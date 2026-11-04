// @vitest-environment node
import { describe, expect, it } from "vitest";
import { EVENTS, sortEvents, todayIST } from "./events";

describe("event corner", () => {
  it("puts upcoming events first, soonest first, then past events newest first", () => {
    const mk = (id: string, start: string) => ({ id, title: id, start, when: start, text: "" });
    const out = sortEvents([mk("a", "2026-01-01"), mk("b", "2026-12-25"), mk("c", "2026-11-20"), mk("d", "2026-06-01")], "2026-11-03");
    expect(out.map((o) => o.event.id)).toEqual(["c", "b", "d", "a"]);
    expect(out.map((o) => o.upcoming)).toEqual([true, true, false, false]);
  });

  it("has unique ids and valid dates", () => {
    expect(new Set(EVENTS.map((e) => e.id)).size).toBe(EVENTS.length);
    for (const e of EVENTS) expect(e.start).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("formats today in India time", () => {
    expect(todayIST(new Date("2026-11-03T20:00:00Z"))).toBe("2026-11-04");
  });
});

describe("event photos", () => {
  it("keeps group photos out of public/ and serves them through the gated route", async () => {
    const { existsSync, readFileSync } = await import("node:fs");
    for (const e of EVENTS) {
      if (!e.groupPhoto) continue;
      expect(existsSync(`private/events/${e.groupPhoto.name}`)).toBe(true);
      expect(existsSync(`public/photos/${e.groupPhoto.name}`)).toBe(false);
    }
    expect(readFileSync("app/api/event-photo/[name]/route.ts", "utf8")).toContain("tokenValid");
  });
});
