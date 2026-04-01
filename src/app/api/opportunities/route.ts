import { NextResponse } from "next/server";

import { ensureDefaultScan, listOpportunities } from "@/db/opportunities";

export async function GET() {
  const current = await listOpportunities();
  const records = current.length ? current : await ensureDefaultScan();

  return NextResponse.json({ records });
}
