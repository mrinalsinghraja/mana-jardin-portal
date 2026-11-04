// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const terms = readFileSync("app/terms/page.tsx", "utf8");
const legal = readFileSync("app/legal/page.tsx", "utf8");

describe("legal pages (MSRX rule: zero liability, never a cap)", () => {
  it("states zero liability and Bengaluru courts", () => {
    expect(terms).toContain("We accept zero liability");
    expect(terms).toContain("Bengaluru, Karnataka");
    expect(terms).toContain("not a company");
  });

  it("never caps liability with a money amount", () => {
    for (const page of [terms, legal]) {
      expect(page).not.toContain("₹1,000");
      expect(page).not.toMatch(/liability is limited to/i);
      expect(page).not.toMatch(/limited to (₹|rs\.?|inr)/i);
    }
  });
});
