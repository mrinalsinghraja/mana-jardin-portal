import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE, cookieOptions, sessionToken, tokenValid } from "@/lib/auth";

// Called on each visit so a device that keeps coming back never expires.
export async function POST() {
  const jar = await cookies();
  if (!tokenValid(jar.get(COOKIE)?.value)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, sessionToken()!, cookieOptions());
  return res;
}
