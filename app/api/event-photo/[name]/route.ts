import { readFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE, tokenValid } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Event photos that show many residents and children. Only for visitors holding the residents' code. */
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!/^[a-z0-9-]+\.jpg$/.test(name)) return new NextResponse("Not found", { status: 404 });
  const jar = await cookies();
  if (!tokenValid(jar.get(COOKIE)?.value)) return new NextResponse("Residents only", { status: 401 });
  try {
    const file = await readFile(path.join(process.cwd(), "private", "events", name));
    return new NextResponse(new Uint8Array(file), {
      headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, no-store" },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
