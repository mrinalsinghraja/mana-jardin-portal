export type Month = { key: string; label: string; year: number };
export type Flat = { id: string; group: string; meter: "old" | "new"; use: (number | null)[] };
export type WaterData = { generated: string; firstReading: string; months: Month[]; flats: Flat[] };

export function median(xs: number[]): number {
  if (xs.length === 0) return 0;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

export function mean(xs: number[]): number {
  return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;
}

const valid = (xs: (number | null)[]) => xs.filter((x): x is number => x !== null);

/** Building total and flat count for each month (flats with a null month are left out). */
export function monthTotals(d: WaterData) {
  return d.months.map((_, i) => {
    const v = valid(d.flats.map((f) => f.use[i]));
    return { total: v.reduce((a, b) => a + b, 0), n: v.length, avg: mean(v), median: median(v) };
  });
}

export function flatAverage(f: Flat): number | null {
  const v = valid(f.use);
  return v.length ? mean(v) : null;
}

export function groupAverages(d: WaterData) {
  const groups = [...new Set(d.flats.map((f) => f.group))];
  return groups.map((g) => {
    const flats = d.flats.filter((f) => f.group === g);
    const avgs = flats.map(flatAverage).filter((x): x is number => x !== null);
    return { group: g, flats: flats.length, avg: mean(avgs) };
  });
}

/** 1 = highest user in that month. Null if the flat has no reading that month. */
export function rankIn(d: WaterData, f: Flat, monthIdx: number): { rank: number; of: number } | null {
  const mine = f.use[monthIdx];
  if (mine === null) return null;
  const all = valid(d.flats.map((x) => x.use[monthIdx]));
  return { rank: all.filter((x) => x > mine).length + 1, of: all.length };
}

export function naturalFlatSort(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true });
}

/**
 * Search key for a flat id or a typed query: "P-15", "P15", "p 15", "p:15", "P_15" and "P-015" all become "p15".
 * Case and every non-alphanumeric are dropped, and leading zeros in the unit number go.
 */
export function flatKey(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/^([a-z]*)0+(?=\d)/, "$1");
}

export function fmt(n: number | null, digits = 1): string {
  return n === null ? "–" : n.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** Flat ids are "<floor letter>-<unit>", e.g. T-15 = third floor, unit 15. */
export const FLOORS: { code: string; name: string }[] = [
  { code: "G", name: "Ground floor" },
  { code: "F", name: "First floor" },
  { code: "S", name: "Second floor" },
  { code: "T", name: "Third floor" },
  { code: "P", name: "Fourth floor" },
];

export function floorName(code: string): string {
  return FLOORS.find((f) => f.code === code)?.name ?? code;
}

export function unitOf(id: string): number {
  return Number(id.split("-")[1]);
}
