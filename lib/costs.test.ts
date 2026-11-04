import { describe, expect, it } from "vitest";
import { flatBill, monthRates, STP_SHARE, TANKER_RATE_PER_KL } from "./costs";

describe("pro-rata costs", () => {
  it("tanker is 10 kL for Rs 1,500 = Rs 150 per kL", () => {
    expect(TANKER_RATE_PER_KL).toBe(150);
    expect(STP_SHARE).toBe(0.8);
  });

  it("mixes tankers and borewell power into one water rate", () => {
    const r = monthRates({ tankers: 20, borewellPower: 20000, stpVendor: 0, stpConsumables: 0 }, 1000)!;
    expect(r.waterCost).toBe(50000);
    expect(r.waterRate).toBe(50);
  });

  it("reproduces the committee's A/B/C/D example (STP Rs 4, usage 1,2,5,2)", () => {
    // Use 1 kL as 1 "unit" and Rs 4 of STP cost over 10 units.
    const r = monthRates({ tankers: 0, borewellPower: 0, stpVendor: 3, stpConsumables: 1 }, 10)!;
    const bills = [1, 2, 5, 2].map((u) => flatBill(r, u, 4));
    expect(bills.map((b) => +b.stp.toFixed(2))).toEqual([0.4, 0.8, 2, 0.8]);
    expect(bills.every((b) => b.stpIfEqual === 1)).toBe(true);
    expect(bills[0].stpSaved).toBeCloseTo(0.6, 5); // A pays less than the equal split
    expect(bills[2].stpSaved).toBeCloseTo(-1, 5); // C pays more
  });

  it("returns null when a month has no bills or no usage", () => {
    expect(monthRates(undefined, 100)).toBeNull();
    expect(monthRates({ tankers: 1, borewellPower: 0, stpVendor: 0, stpConsumables: 0 }, 0)).toBeNull();
  });
});
