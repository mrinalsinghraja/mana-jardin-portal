import { describe, expect, it } from "vitest";
import { BENCHMARK_LPCD, EMPTY_HOUSEHOLD, FLUSH_LPCD, LPCD, estimate, verdict } from "./household";

describe("household estimate", () => {
  it("two adults for a 30-day month = 2 x 95 x 30 = 5.7 kL", () => {
    expect(estimate(EMPTY_HOUSEHOLD).totalKl).toBeCloseTo(5.7, 5);
  });

  it("a baby adds water but less than an adult", () => {
    const base = estimate(EMPTY_HOUSEHOLD).totalKl;
    const withBaby = estimate({ ...EMPTY_HOUSEHOLD, babies: 1 }).totalKl;
    expect(withBaby - base).toBeCloseTo(2.1, 5); // 70 L x 30 days
    expect(withBaby - base).toBeLessThan(2.85);
  });

  it("meal guests and staying guests add up", () => {
    const e = estimate({ ...EMPTY_HOUSEHOLD, dinnerGuests: 4, dinnerTimes: 3, stayGuests: 2, stayDays: 5 });
    expect(e.guestsKl).toBeCloseTo((4 * 3 * 15 + 2 * 5 * 95) / 1000, 5);
  });

  it("ignores junk input", () => {
    const e = estimate({ ...EMPTY_HOUSEHOLD, adults: -3, children: NaN as unknown as number });
    expect(e.totalKl).toBe(0);
    expect(e.perPersonLitresPerDay).toBeNull();
  });

  it("stay days cannot exceed the month", () => {
    const e = estimate({ ...EMPTY_HOUSEHOLD, adults: 0, stayGuests: 1, stayDays: 99 });
    expect(e.guestsKl).toBeCloseTo(2.85, 5);
  });

  it("excludes flushing: adult guide is benchmark minus flushing share", () => {
    expect(LPCD.adult).toBe(BENCHMARK_LPCD - FLUSH_LPCD);
  });

  it("pets add water: a large dog 25 L/day, a cat 5 L/day over 30 days", () => {
    const base = estimate(EMPTY_HOUSEHOLD).totalKl;
    expect(estimate({ ...EMPTY_HOUSEHOLD, dogsLarge: 1, cats: 1 }).petsKl).toBeCloseTo(0.9, 5);
    expect(estimate({ ...EMPTY_HOUSEHOLD, dogsLarge: 1, cats: 1 }).totalKl - base).toBeCloseTo(0.9, 5);
  });

  it("aquarium and turtle count", () => {
    const e = estimate({ ...EMPTY_HOUSEHOLD, tanksLarge: 1, turtles: 1 });
    expect(e.petsKl).toBeCloseTo((8 + 8) * 30 / 1000, 5);
  });

  it("helpers scale by how often they come", () => {
    const daily = estimate({ ...EMPTY_HOUSEHOLD, cleaningHelp: 2, cook: 2 }).helpKl;
    const some = estimate({ ...EMPTY_HOUSEHOLD, cleaningHelp: 1, cook: 1 }).helpKl;
    expect(daily).toBeCloseTo(0.9, 5);
    expect(some).toBeCloseTo(0.36, 5);
    expect(estimate(EMPTY_HOUSEHOLD).helpKl).toBe(0);
  });

  it("a dishwasher trims family use by 3 L per person per day", () => {
    const no = estimate(EMPTY_HOUSEHOLD).residentsKl;
    const yes = estimate({ ...EMPTY_HOUSEHOLD, dishwasher: 1 }).residentsKl;
    expect(no - yes).toBeCloseTo((2 * 3 * 30) / 1000, 5);
  });

  it("verdict bands", () => {
    expect(verdict(7, 10).tone).toBe("good");
    expect(verdict(10.5, 10).tone).toBe("ok");
    expect(verdict(12, 10).tone).toBe("warn");
    expect(verdict(15, 10).tone).toBe("high");
  });
});
