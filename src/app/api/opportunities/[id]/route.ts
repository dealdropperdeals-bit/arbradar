import { NextResponse } from "next/server";

import { updateOpportunity } from "@/db/opportunities";
import type { OpportunityUpdateInput } from "@/types/opportunity";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const input = (await request.json()) as OpportunityUpdateInput;
    const { id } = await context.params;
    const record = await updateOpportunity(id, input);

    return NextResponse.json({ record });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Could not update opportunity.",
      },
      { status: 400 },
    );
  }
}
