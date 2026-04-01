import { NextResponse } from "next/server";

import { runScannerScan } from "@/db/opportunities";
import type { ScanRequest } from "@/types/opportunity";

export async function POST(request: Request) {
  try {
    const input = (await request.json()) as ScanRequest;
    const records = await runScannerScan(input);

    return NextResponse.json({ records });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Scan failed.",
      },
      { status: 400 },
    );
  }
}
