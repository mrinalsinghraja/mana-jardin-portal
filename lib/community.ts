// Public facts about Mana Jardin shown on the home page.
export const ADDRESS = {
  lines: [
    "Mana Jardin Apartment",
    "HN Halli Lake Road, near Radha Reddy Layout",
    "Sarjapur Road",
    "Bengaluru, Karnataka, India 560035",
  ],
  maps: "https://maps.app.goo.gl/iwFwdriGeWF81syA9",
};

export const ASSOCIATION_NAME = "Mana Jardin Apartment Owners Association";

/** What the association looks after, taken from its departments. */
export const AROUND = [
  { title: "Water", text: "Our own borewells, topped up by tankers when needed. Every flat is metered, and the bill is shared by use." },
  { title: "Sewage treatment (STP)", text: "All used water is treated on site and reused for the gardens and flush tanks." },
  { title: "Security and CCTV", text: "Gate security and camera cover across the community." },
  { title: "Housekeeping", text: "Keeping the common areas clean and cared for." },
  { title: "Power backup and lifts", text: "Electricity, generator backup and lift upkeep." },
  { title: "Gym and clubhouse", text: "A gym and clubhouse for residents." },
  { title: "Swimming pool", text: "A residents’ pool, looked after by the association." },
  { title: "Landscape and culture", text: "The gardens that give Mana Jardin its name, and the community’s festivals and events." },
];

/** Photos from Mana Jardin's Google Maps listing, resized under 100 KB each. */
export const PHOTOS = [
  { src: "/photos/mj-pool.jpg", w: 800, h: 600, alt: "The swimming pool beside the pergola walkway, with flats rising behind" },
  { src: "/photos/mj-courtyard.jpg", w: 640, h: 853, alt: "The central courtyard and pool seen from a balcony" },
  { src: "/photos/mj-courts.jpg", w: 868, h: 788, alt: "The sports courts, with trees beyond" },
  { src: "/photos/mj-walkway.jpg", w: 500, h: 889, alt: "A shaded walkway under bamboo and old trees" },
  { src: "/photos/mj-pergola.jpg", w: 640, h: 853, alt: "A red pergola over the pool, with the blocks behind" },
  { src: "/photos/mj-garden.jpg", w: 540, h: 674, alt: "Morning light through the garden trees" },
];

/** The children's library in the Yoga Room (run by the owner's library project, library.msrx.co.in). */
export const LIBRARY = {
  site: "https://library.msrx.co.in",
  join: "https://library.msrx.co.in/join",
  facts: [
    { big: "Free", small: "No fee to join" },
    { big: "5–16", small: "Years old" },
    { big: "2 books", small: "At a time" },
    { big: "14 days", small: "To read them" },
  ],
  photos: [
    { src: "/photos/lib-poster.jpg", w: 900, h: 290, alt: "The Children’s Library poster: free books for every child aged 5 to 16, in the Yoga Room, with a QR code to make a child’s card" },
    { src: "/photos/lib-shelves.jpg", w: 520, h: 1144, alt: "The library shelves in the Yoga Room, rows of children’s books numbered by book ID" },
    { src: "/photos/lib-card.jpg", w: 620, h: 709, alt: "The library’s reader card: ages 5 to 16, 2 books at a time, 14 days to keep them" },
  ],
};

/** National helplines, public. 108 is the medical helpline listed in the Rule Book. */
export const EMERGENCY = [
  { name: "Police", number: "100", tone: "police" },
  { name: "Ambulance", number: "102", tone: "ambulance" },
  { name: "Fire", number: "101", tone: "fire" },
  { name: "Emergency (any)", number: "112", tone: "any" },
  { name: "Medical helpline", number: "108", tone: "ambulance" },
  { name: "Women’s helpline", number: "181", tone: "any" },
  { name: "Child helpline", number: "1098", tone: "any" },
] as const;
