import { readFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE, tokenValid } from "@/lib/auth";
import { EVIDENCE_FILE } from "@/lib/byelaws";

export const dynamic = "force-dynamic";

/** Screenshot of the Rule Book in the ApnaComplex repository. It names residents, so it needs the code. */
export async function GET(req: Request) {
  const jar = await cookies();
  if (!tokenValid(jar.get(COOKIE)?.value)) {
    return NextResponse.redirect(new URL("/byelaws?locked=1", req.url), 303);
  }
  const file = await readFile(path.join(process.cwd(), EVIDENCE_FILE));
  return new NextResponse(new Uint8Array(file), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, no-store" },
  });
}
