import { cookies } from "next/headers";
import type { Metadata } from "next";
import data from "@/lib/water.json";
import costs from "@/lib/costs.json";
import { COOKIE, isConfigured, tokenValid } from "@/lib/auth";
import type { Costs } from "@/lib/costs";
import type { WaterData } from "@/lib/stats";
import { Dashboard } from "@/components/Dashboard";
import { Gate } from "@/components/Gate";
import { Renew } from "@/components/Renew";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Water usage", robots: { index: false, follow: false } };

export default async function WaterPage() {
  const jar = await cookies();
  if (!tokenValid(jar.get(COOKIE)?.value)) {
    return <Gate configured={isConfigured()} />;
  }
  return (
    <>
      <Renew />
      <Dashboard data={data as WaterData} costs={costs as Costs} />
    </>
  );
}
