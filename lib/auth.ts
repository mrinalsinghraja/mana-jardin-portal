import { createHash, createHmac, timingSafeEqual } from "node:crypto";

export const COOKIE = "mj_water";
// Browsers cap cookie lifetime at ~400 days, so the cookie is re-issued on every visit.
export const COOKIE_MAX_AGE = 400 * 24 * 60 * 60;

function secret(): string | null {
  const s = process.env.MJ_SESSION_SECRET;
  return s && s.length >= 16 ? s : null;
}

function accessCode(): string | null {
  const c = process.env.MJ_ACCESS_CODE?.trim();
  return c ? c : null;
}

export function isConfigured(): boolean {
  return secret() !== null && accessCode() !== null;
}

function digest(s: string): Buffer {
  return createHash("sha256").update(s).digest();
}

export function codeMatches(attempt: string): boolean {
  const code = accessCode();
  if (!code) return false;
  return timingSafeEqual(digest(attempt.trim()), digest(code));
}

/** Token is bound to the current code, so rotating MJ_ACCESS_CODE signs everyone out. */
export function sessionToken(): string | null {
  const s = secret();
  const c = accessCode();
  if (!s || !c) return null;
  return createHmac("sha256", s).update(`mj-water-v1:${c}`).digest("hex");
}

export function tokenValid(value: string | undefined): boolean {
  const expected = sessionToken();
  if (!expected || !value) return false;
  const a = Buffer.from(value);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  };
}

// Best-effort brute-force brake (per server instance). The code is not confidential
// data's last line of defence, only a speed bump for guessers.
const fails = new Map<string, { n: number; until: number }>();

export function lockedFor(ip: string): number {
  const f = fails.get(ip);
  return f && f.until > Date.now() ? Math.ceil((f.until - Date.now()) / 1000) : 0;
}

export function recordFailure(ip: string) {
  const f = fails.get(ip) ?? { n: 0, until: 0 };
  f.n += 1;
  if (f.n >= 5) {
    f.until = Date.now() + 60_000 * Math.min(f.n - 4, 30);
  }
  fails.set(ip, f);
}

export function clearFailures(ip: string) {
  fails.delete(ip);
}
