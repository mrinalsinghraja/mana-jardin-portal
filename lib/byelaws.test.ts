// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ALL_RULES, BYELAWS_FILE, EVIDENCE_FILE, BYELAWS_PAGES, GLANCE, SECTIONS } from "./byelaws";

describe("byelaws summary", () => {
  it("cites only pages that exist in the published PDF", () => {
    for (const r of [...ALL_RULES, ...GLANCE]) {
      // every rule cites the byelaws, the Rule Book or the GBM decisions
      expect(r.page !== undefined || !!r.book || !!r.gbm || !!r.notice).toBe(true);
      if (r.page !== undefined) {
        expect(r.page).toBeGreaterThanOrEqual(1);
        expect(r.page).toBeLessThanOrEqual(BYELAWS_PAGES);
      }
    }
  });

  it("has unique rule titles and section ids", () => {
    const titles = ALL_RULES.map((r) => r.title);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(SECTIONS.map((s) => s.id)).size).toBe(SECTIONS.length);
  });

  it("ships a PDF with the right page count, and no signature sheets", () => {
    expect(existsSync(BYELAWS_FILE)).toBe(true);
    const bytes = readFileSync(BYELAWS_FILE);
    expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
    const pages = bytes.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length;
    expect(pages).toBe(BYELAWS_PAGES);
    expect(bytes.length).toBeLessThan(4 * 1024 * 1024); // Vercel caps non-streamed responses at 4.5 MB
  });

  it("keeps the PDF behind the residents' code", () => {
    const route = readFileSync("app/api/byelaws/route.ts", "utf8");
    expect(route).toContain("tokenValid");
    expect(existsSync("public/mana-jardin-byelaws.pdf")).toBe(false);
    const evidence = readFileSync("app/api/rulebook-evidence/route.ts", "utf8");
    expect(evidence).toContain("tokenValid");
    expect(existsSync(EVIDENCE_FILE)).toBe(true);
    expect(existsSync("public/rulebook-apnacomplex.jpg")).toBe(false);
  });
});

describe("rule book rules", () => {
  it("leaves out the drafting notes found inside the docx", () => {
    const all = JSON.stringify(SECTIONS);
    expect(all).not.toMatch(/Open for discussion/i);
    expect(all).not.toMatch(/Check by law/i);
    expect(all).not.toContain("Rs. 800");
  });
});
