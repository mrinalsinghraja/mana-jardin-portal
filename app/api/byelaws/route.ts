import { readFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE, tokenValid } from "@/lib/auth";
import { BYELAWS_FILE } from "@/lib/byelaws";

export const dynamic = "force-dynamic";

/** The registered byelaws as a PDF, for residents who hold the code. */
export async function GET(req: Request) {
  const jar = await cookies();
  if (!tokenValid(jar.get(COOKIE)?.value)) {
    return NextResponse.redirect(new URL("/byelaws?locked=1", req.url), 303);
  }
  const file = await readFile(path.join(process.cwd(), BYELAWS_FILE));
  return new NextResponse(new Uint8Array(file), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Mana-Jardin-Byelaws.pdf"',
      "Cache-Control": "private, no-store",
    },
  });
}
