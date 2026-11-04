import { NextResponse } from "next/server";
import {
  COOKIE,
  clearFailures,
  codeMatches,
  cookieOptions,
  isConfigured,
  lockedFor,
  recordFailure,
  sessionToken,
} from "@/lib/auth";

export async function POST(req: Request) {
  if (!isConfigured()) {
    return NextResponse.json({ error: "Portal is not set up yet." }, { status: 503 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const wait = lockedFor(ip);
  if (wait > 0) {
    return NextResponse.json({ error: `Too many tries. Wait ${wait}s and try again.` }, { status: 429 });
  }

  let code = "";
  try {
    const body = await req.json();
    code = typeof body?.code === "string" ? body.code.slice(0, 128) : "";
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  if (!codeMatches(code)) {
    recordFailure(ip);
    await new Promise((r) => setTimeout(r, 500));
    return NextResponse.json({ error: "That code is not right." }, { status: 401 });
  }

  clearFailures(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, sessionToken()!, cookieOptions());
  return res;
}
