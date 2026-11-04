// @vitest-environment node
import { describe, expect, it } from "vitest";
import { today } from "./today";

// 2026-11-03 is a Tuesday. IST is UTC+5:30.
const ist = (iso: string) => new Date(`${iso}+05:30`);

describe("today at Mana Jardin", () => {
  it("knows dry waste days", () => {
    expect(today(ist("2026-11-03T08:00")).waste.dryToday).toBe(true); // Tuesday
    expect(today(ist("2026-11-07T08:00")).waste.dryToday).toBe(true); // Saturday
    const wed = today(ist("2026-11-04T08:00"));
    expect(wed.waste.dryToday).toBe(false);
    expect(wed.waste.text).toContain("Saturday");
    expect(today(ist("2026-11-08T08:00")).waste.text).toContain("Tuesday"); // Sunday
  });

  it("tracks Silent Hours, 1 pm to 3 pm", () => {
    expect(today(ist("2026-11-03T12:59")).silent.state).toBe("before");
    expect(today(ist("2026-11-03T13:00")).silent.state).toBe("now");
    expect(today(ist("2026-11-03T14:59")).silent.state).toBe("now");
    expect(today(ist("2026-11-03T15:00")).silent.state).toBe("after");
  });

  it("uses India time, not the server's", () => {
    // 20:00 UTC Tuesday is 01:30 Wednesday in India.
    expect(today(new Date("2026-11-03T20:00:00Z")).weekday).toBe("Wednesday");
  });
});
