// Sample association data for the public repository. The real committee, tradespeople and security
// numbers are residents' personal details and live only in the private deployment.
// Names, flats and phone numbers are rendered only for visitors who have unlocked the portal with the
// residents' code. Never import this into a client component.
import "server-only";

export type Person = { name: string; flat: string; phone: string };
export type Officer = Person & { role: string };
export type Department = { name: string; primary: Person; secondary: Person };

const p = (name: string, flat: string, phone: string): Person => ({ name, flat, phone });

const A = p("Resident A", "G-1", "9000000001");
const B = p("Resident B", "F-2", "9000000002");
const C = p("Resident C", "S-3", "9000000003");
const D = p("Resident D", "T-4", "9000000004");
const E = p("Resident E", "P-5", "9000000005");
const F = p("Resident F", "G-6", "9000000006");

export const TERM = "2026–2027";

export const OFFICERS: Officer[] = [
  { role: "President", ...A },
  { role: "Secretary", ...B },
  { role: "Treasurer", ...C },
];

export const DEPARTMENTS: Department[] = [
  { name: "Water", primary: D, secondary: E },
  { name: "STP", primary: E, secondary: F },
  { name: "Security", primary: F, secondary: A },
  { name: "Housekeeping", primary: A, secondary: B },
  { name: "Electricity, generator and lifts", primary: B, secondary: C },
  { name: "Gym and clubhouse", primary: C, secondary: D },
  { name: "Swimming pool", primary: D, secondary: E },
  { name: "CCTV", primary: E, secondary: F },
  { name: "Landscape and cultural", primary: F, secondary: A },
];

export type Service = { trade: string; name: string; phone: string; note: string };

/** Tradespeople residents use. Residents only: these are private individuals' numbers. */
export const SERVICES: Service[] = [
  {
    trade: "Plumber",
    name: "Sample Plumber",
    phone: "9000000011",
    note: "Under contract with the association. Fixes regular plumbing faults with no labour charge; you pay only for parts.",
  },
  {
    trade: "Electrician",
    name: "Sample Electrician",
    phone: "9000000012",
    note: "A regular electrician. Paid service only. Residents arrange electricians, carpenters and others directly.",
  },
];

/** 24/7 security desk, for security issues late at night. */
export const SECURITY = { mobile: "9000000021", landline: "08000000000", intercom: "9" };

/** "9000000001" → "+91 90000 00001". */
export const fmtPhone = (n: string) => `+91 ${n.slice(0, 5)} ${n.slice(5)}`;
