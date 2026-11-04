// Mana Jardin water bill and STP charge, both shared pro-rata by each flat's metered kL.
//
// Water cost  = tanker bills + the electricity bill of the dedicated borewell meter.
// STP cost    = vendor charge + consumables (about 80% of all incoming water ends up in
//               the STP, so STP cost follows water use instead of being split equally).
// Rate per kL = month's cost / total metered kL of all flats that month.
// Flat's bill = its kL x rate. All figures come from the monthly bills; none are guessed.

export const TANKER_KL = 10; // one tanker is about 10,000 litres
export const TANKER_RATE = 1500; // rupees per tanker (about Rs 150 per kL)
export const STP_SHARE = 0.8; // share of incoming water that is treated in the STP

/** One month of bills, in rupees. Missing months simply have no entry. */
export type MonthCosts = {
  tankers: number; // tankers delivered that month
  tankerRate?: number; // rupees per tanker, if different from TANKER_RATE
  borewellPower: number; // electricity bill of the borewell meter
  stpVendor: number; // monthly STP vendor charge
  stpConsumables: number; // STP consumables
};
export type Costs = Record<string, MonthCosts>; // key "2026-09"

export type MonthRates = {
  waterCost: number;
  stpCost: number;
  waterRate: number; // rupees per kL
  stpRate: number;
  tankers: number;
};

const num = (x: unknown) => (typeof x === "number" && Number.isFinite(x) && x >= 0 ? x : 0);

export function monthRates(c: MonthCosts | undefined, totalKl: number): MonthRates | null {
  if (!c || totalKl <= 0) return null;
  const tankerCost = num(c.tankers) * (num(c.tankerRate) || TANKER_RATE);
  const waterCost = tankerCost + num(c.borewellPower);
  const stpCost = num(c.stpVendor) + num(c.stpConsumables);
  return { waterCost, stpCost, waterRate: waterCost / totalKl, stpRate: stpCost / totalKl, tankers: num(c.tankers) };
}

export type FlatBill = { water: number; stp: number; total: number; stpIfEqual: number; stpSaved: number };

/** stpSaved > 0 means pro-rata is cheaper than an equal split for this flat. */
export function flatBill(r: MonthRates, kl: number, flats: number): FlatBill {
  const water = kl * r.waterRate;
  const stp = kl * r.stpRate;
  const stpIfEqual = flats > 0 ? r.stpCost / flats : 0;
  return { water, stp, total: water + stp, stpIfEqual, stpSaved: stpIfEqual - stp };
}

export function rupees(n: number): string {
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

/** Tanker-only rate in rupees per kL, the one price we know for certain. */
export const TANKER_RATE_PER_KL = TANKER_RATE / TANKER_KL;
