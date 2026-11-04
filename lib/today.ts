// "Today at Mana Jardin" on the home page: what applies right now, worked out in India time.
// Waste: wet and reject daily, dry on Tuesdays and Saturdays, bins out around 9 am.
// Silent Hours: 1 pm to 3 pm every day (June 2026 GBM).
import { EVENTS, sortEvents, todayIST, type MjEvent } from "./events";

const DRY_DAYS = [2, 6]; // Tuesday, Saturday
const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export type Today = {
  weekday: string;
  dateLabel: string;
  waste: { dryToday: boolean; text: string };
  silent: { state: "before" | "now" | "after"; text: string };
  event: { event: MjEvent; upcoming: boolean } | null;
};

function istParts(now: Date) {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const parts = Object.fromEntries(f.formatToParts(now).map((p) => [p.type, p.value]));
  const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  return { dow, minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

export function today(now = new Date(), events = EVENTS): Today {
  const { dow, minutes } = istParts(now);
  const dryToday = DRY_DAYS.includes(dow);
  const nextDry = DAY[[1, 2, 3, 4, 5, 6, 7].map((d) => (dow + d) % 7).find((d) => DRY_DAYS.includes(d))!];

  const silent: Today["silent"] =
    minutes < 13 * 60
      ? { state: "before", text: "Silent Hours from 1 pm to 3 pm today" }
      : minutes < 15 * 60
        ? { state: "now", text: "Silent Hours now, until 3 pm" }
        : { state: "after", text: "Silent Hours were 1 pm to 3 pm" };

  const sorted = sortEvents(events, todayIST(now));
  return {
    weekday: DAY[dow],
    dateLabel: new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "long" }).format(now),
    waste: {
      dryToday,
      text: dryToday ? "Wet, reject and dry waste today" : `Wet and reject waste today. Dry waste next on ${nextDry}`,
    },
    silent,
    event: sorted[0] ?? null,
  };
}
