import { DashboardApp } from "@/components/product/dashboard-app";
import { ensureDefaultScan } from "@/db/opportunities";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const records = await ensureDefaultScan();

  return <DashboardApp initialRecords={records} />;
}
