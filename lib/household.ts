// Planning estimate of how much metered water a household "should" use per month.
// Benchmark: 135 litres per person per day (IS:1172, urban, with flushing). At Mana Jardin
// toilet flushing comes from a separate supply and is NOT on the flat meter (owner
// confirmed 2026-11-03), so we drop the ~40 L flushing share: 135 - 40 = 95 L for an adult
// (bathing 55, clothes 20, utensils 10, cooking 5, drinking 5). The other rows are our own
// assumptions tuned for age. A guide, not a limit.

export const BENCHMARK_LPCD = 135;
export const FLUSH_LPCD = 40;

export const LPCD = {
  adult: 95,
  child: 85, // 5-17 years
  toddler: 75, // 1-4 years: smaller, but more washing of clothes and bedding
  baby: 70, // under 1: little to drink, but nappies, bottles and laundry
  mealGuest: 15, // one person for one lunch or dinner: cooking, utensils, drinking
  stayGuest: 95, // a guest staying over lives like an adult
} as const;

// Extras, litres per day (our estimates: drinking, bowl and tank cleaning, baths, floor washing).
export const PET_LPD = {
  dogSmall: 15, // small or medium dog: drinking, weekly bath, paws and floor washing
  dogLarge: 25,
  cat: 5,
  bird: 2,
  turtle: 8, // turtle or tortoise: tank water changed often
  tankSmall: 3, // aquarium up to ~100 L: about 20% water change a week
  tankLarge: 8, // aquarium 100-300 L
} as const;

// Domestic help tends to leave taps running longer than the family would.
export const HELP_LPD = { cleaning: 15, cook: 15 } as const;
export const HELP_VISITS = [0, 0.4, 1] as const; // none, a few days a week, every day
export const DISHWASHER_SAVING_LPD = 3; // per person: a machine uses less than washing by hand

export type Household = {
  adults: number;
  children: number;
  toddlers: number;
  babies: number;
  lunchGuests: number; // people per lunch visit
  lunchTimes: number; // lunch visits per month
  dinnerGuests: number;
  dinnerTimes: number;
  stayGuests: number;
  stayDays: number; // days each staying guest stays this month
  dogsSmall: number;
  dogsLarge: number;
  cats: number;
  birds: number;
  turtles: number;
  tanksSmall: number;
  tanksLarge: number;
  cleaningHelp: number; // 0 none, 1 a few days a week, 2 every day
  cook: number; // same scale
  dishwasher: number; // 0 no, 1 yes
};

export const EMPTY_HOUSEHOLD: Household = {
  adults: 2,
  children: 0,
  toddlers: 0,
  babies: 0,
  lunchGuests: 0,
  lunchTimes: 0,
  dinnerGuests: 0,
  dinnerTimes: 0,
  stayGuests: 0,
  stayDays: 0,
  dogsSmall: 0,
  dogsLarge: 0,
  cats: 0,
  birds: 0,
  turtles: 0,
  tanksSmall: 0,
  tanksLarge: 0,
  cleaningHelp: 0,
  cook: 0,
  dishwasher: 0,
};

export type Estimate = {
  residents: number; // people living in the flat
  residentsKl: number;
  petsKl: number;
  helpKl: number;
  guestsKl: number;
  totalKl: number;
  perPersonLitresPerDay: number | null;
};

const n = (x: unknown) => (typeof x === "number" && Number.isFinite(x) && x > 0 ? Math.floor(x) : 0);

export function estimate(h: Household, daysInMonth = 30): Estimate {
  const people = n(h.adults) + n(h.children) + n(h.toddlers) + n(h.babies);
  const residentLitresPerDay = Math.max(
    0,
    n(h.adults) * LPCD.adult +
      n(h.children) * LPCD.child +
      n(h.toddlers) * LPCD.toddler +
      n(h.babies) * LPCD.baby -
      (n(h.dishwasher) ? people * DISHWASHER_SAVING_LPD : 0),
  );
  const petLitresPerDay =
    n(h.dogsSmall) * PET_LPD.dogSmall +
    n(h.dogsLarge) * PET_LPD.dogLarge +
    n(h.cats) * PET_LPD.cat +
    n(h.birds) * PET_LPD.bird +
    n(h.turtles) * PET_LPD.turtle +
    n(h.tanksSmall) * PET_LPD.tankSmall +
    n(h.tanksLarge) * PET_LPD.tankLarge;
  const level = (x: number) => HELP_VISITS[Math.min(n(x), HELP_VISITS.length - 1)];
  const helpLitresPerDay = level(h.cleaningHelp) * HELP_LPD.cleaning + level(h.cook) * HELP_LPD.cook;
  const guestLitres =
    n(h.lunchGuests) * n(h.lunchTimes) * LPCD.mealGuest +
    n(h.dinnerGuests) * n(h.dinnerTimes) * LPCD.mealGuest +
    n(h.stayGuests) * Math.min(n(h.stayDays), daysInMonth) * LPCD.stayGuest;
  const residentsKl = (residentLitresPerDay * daysInMonth) / 1000;
  const petsKl = (petLitresPerDay * daysInMonth) / 1000;
  const helpKl = (helpLitresPerDay * daysInMonth) / 1000;
  const guestsKl = guestLitres / 1000;
  return {
    residents: people,
    residentsKl,
    petsKl,
    helpKl,
    guestsKl,
    totalKl: residentsKl + petsKl + helpKl + guestsKl,
    perPersonLitresPerDay: people ? (residentsKl * 1000) / daysInMonth / people : null,
  };
}

export type Verdict = { tone: "good" | "ok" | "warn" | "high"; headline: string; detail: string };

/** Compare actual monthly use with the recommended figure. */
export function verdict(actualKl: number, recommendedKl: number): Verdict {
  if (recommendedKl <= 0) return { tone: "ok", headline: "", detail: "" };
  const pct = Math.round(((actualKl - recommendedKl) / recommendedKl) * 100);
  const abs = Math.abs(pct);
  if (pct <= -10)
    return {
      tone: "good",
      headline: `${abs}% below the guide`,
      detail: "You are using less than the recommended amount. Nicely done, you are saving water.",
    };
  if (pct < 10)
    return {
      tone: "ok",
      headline: "Right on the guide",
      detail: "Your use is close to what a household like yours is recommended to use.",
    };
  if (pct < 40)
    return {
      tone: "warn",
      headline: `${abs}% above the guide`,
      detail: "A little more than recommended. Shorter showers, full washing-machine loads and fixing any dripping tap can bring it down.",
    };
  return {
    tone: "high",
    headline: `${abs}% above the guide`,
    detail: "Well above the recommended amount. Check for a leaking tap, flush tank or overhead-tank float, and for pets, helpers or people not counted above.",
  };
}
