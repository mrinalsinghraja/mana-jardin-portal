// Event corner on the home page. Add the newest event to the top of the list; the page sorts by date.
// `start` is the first day (YYYY-MM-DD, India time); when only the month is known it is just the sort key and
// `when` carries the wording. A public photo goes in public/photos and must not show children's faces, since the
// home page is public. Group photos go in private/events and are shown to residents only.
export type MjEvent = {
  id: string;
  title: string;
  start: string;
  when: string;
  where?: string;
  text: string;
  photo?: { src: string; w: number; h: number; alt: string };
  /** Shows many residents and children, so it is served only to residents (private/events/<name>). */
  groupPhoto?: { name: string; w: number; h: number; alt: string };
};

export const EVENTS: MjEvent[] = [
  {
    id: "rajyotsava-2026",
    title: "Karnataka Rajyotsava 2026",
    start: "2026-11-01",
    when: "Sunday, 1 November 2026",
    where: "Mana Jardin",
    text: "Mana Jardin celebrated Karnataka Rajyotsava. Residents gathered at the flagpole as the red and yellow Kannada flag went up, with a fresh flower rangoli laid at the foot of the pole.",
    photo: {
      src: "/photos/event-rajyotsava-2026.jpg",
      w: 430,
      h: 1019,
      alt: "Residents hoisting the red and yellow Kannada flag at Mana Jardin, with flower petals around the flagpole base and a flower rangoli on the ground",
    },
  },
  {
    id: "ganesh-2026",
    title: "Ganesh Chaturthi 2026",
    start: "2026-09-01",
    when: "September 2026",
    where: "Mana Jardin",
    text: "Mana Jardin celebrated Ganesh Chaturthi together. The idol was garlanded with marigolds and roses against a backdrop of banana leaves and lights, with fruit, coconuts and lamps laid out for the puja. In the evening residents gathered around the idol under strings of lights.",
    photo: {
      src: "/photos/event-ganesh-2026.jpg",
      w: 430,
      h: 573,
      alt: "The Ganesh idol at Mana Jardin, garlanded with yellow and red flowers, with bananas, pineapples and brass lamps in front",
    },
    groupPhoto: {
      name: "ganesh-2026-group.jpg",
      w: 1000,
      h: 750,
      alt: "Residents of Mana Jardin gathered around the Ganesh idol in the evening, under strings of lights",
    },
  },
];

/** Today's date in India as YYYY-MM-DD. */
export function todayIST(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
}

/** Upcoming events first (soonest first), then past events (newest first). */
export function sortEvents(events: MjEvent[], today = todayIST()): { event: MjEvent; upcoming: boolean }[] {
  const up = events.filter((e) => e.start >= today).sort((a, b) => a.start.localeCompare(b.start));
  const past = events.filter((e) => e.start < today).sort((a, b) => b.start.localeCompare(a.start));
  return [...up.map((event) => ({ event, upcoming: true })), ...past.map((event) => ({ event, upcoming: false }))];
}
