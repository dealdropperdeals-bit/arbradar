import { NextResponse } from "next/server";

import { listOpportunities } from "@/db/opportunities";
import { exportOpportunitiesToCsv } from "@/lib/export/csv";
import { productConfig } from "@/lib/config/product";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const scope = searchParams.get("scope") ?? "all";
  const ids = searchParams.get("ids")?.split(",").filter(Boolean) ?? [];
  const records = await listOpportunities();

  const filtered =
    scope === "saved"
      ? records.filter((record) => record.saved)
      : scope === "current" && ids.length
        ? records.filter((record) => ids.includes(record.id))
        : records;

  const csv = exportOpportunitiesToCsv(filtered);
  const filename = `${productConfig.exportPrefix}-${scope}.csv`;

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
