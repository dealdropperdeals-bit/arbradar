import type { OpportunityRecord, ScanRequest } from "@/types/opportunity";

export interface SourceAdapter {
  name: string;
  mode: "demo" | "placeholder-live";
  scan(input: ScanRequest): Promise<OpportunityRecord[]>;
}
