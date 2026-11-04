import { describe, expect, it } from "vitest";
import data from "./water.json";
import { flatAverage, median, monthTotals, rankIn, type WaterData } from "./stats";

const d = data as WaterData;

describe("stats", () => {
  it("median handles even and odd lists", () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([4, 1, 3, 2])).toBe(2.5);
    expect(median([])).toBe(0);
  });

  it("old-meter litres are converted to kL, so no flat reads as thousands", () => {
    for (const f of d.flats) for (const u of f.use) if (u !== null) expect(u).toBeLessThan(200);
  });

  it("building totals are the sum of every flat's use that month", () => {
    const t = monthTotals(d);
    d.months.forEach((_, i) => {
      const sum = d.flats.reduce((a, f) => a + (f.use[i] ?? 0), 0);
      expect(t[i].total).toBeCloseTo(sum, 6);
    });
  });

  it("keeps a month with no usable reading as null, never zero", () => {
    expect(d.flats.some((f) => f.use.includes(null))).toBe(true);
    for (const f of d.flats) for (const u of f.use) expect(u === null || u >= 0).toBe(true);
  });

  it("never exports occupancy notes", () => {
    expect(JSON.stringify(d).toLowerCase()).not.toMatch(/absen|vacat|empty/);
  });

  it("rank is 1 for the top user in the latest month", () => {
    const last = d.months.length - 1;
    const top = [...d.flats].sort((a, b) => (b.use[last] ?? -1) - (a.use[last] ?? -1))[0];
    expect(rankIn(d, top, last)?.rank).toBe(1);
    expect(flatAverage(top)).toBeGreaterThan(0);
  });
});

describe("flat search", () => {
  it("treats every way of typing a flat as the same flat", async () => {
    const { flatKey } = await import("./stats");
    for (const floor of ["G", "F", "S", "T", "P"]) {
      const want = flatKey(`${floor}-15`);
      for (const typed of [`${floor}-15`, `${floor}15`, `${floor} 15`, `${floor.toLowerCase()}:15`, `${floor}_15`, ` ${floor}.15 `, `${floor}-015`, `${floor} - 15`])
        expect(flatKey(typed)).toBe(want);
    }
    expect(flatKey("P-15")).toBe("p15");
    expect(flatKey("P-5")).toBe("p5");
    expect(flatKey("P-05")).toBe("p5");
    expect(flatKey("15")).toBe("15");
    expect(flatKey("")).toBe("");
  });

  it("matches the real flats in the data", async () => {
    const { flatKey } = await import("./stats");
    const data = (await import("./water.json")).default as { flats: { id: string }[] };
    for (const f of data.flats) {
      const hits = data.flats.filter((g) => flatKey(g.id) === flatKey(f.id.replace("-", ":")));
      expect(hits.map((h) => h.id)).toEqual([f.id]);
    }
  });
});
