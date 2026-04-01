import { sharedPlatformConfig } from "@/lib/config/shared-platform";
import type { SourceAdapter } from "@/lib/sources/types";
import type { OpportunityRecord, ScanRequest } from "@/types/opportunity";
import { DemoSourceAdapter } from "./demo-adapter";

class PlaceholderLiveAdapter implements SourceAdapter {
  name = "placeholder-live-adapter";
  mode = "placeholder-live" as const;

  async scan(input: ScanRequest): Promise<OpportunityRecord[]> {
    void input;
    throw new Error("Live source adapter not configured for this scanner yet.");
  }
}

export function resolveSourceAdapter(): SourceAdapter {
  return sharedPlatformConfig.enableDemoMode
    ? new DemoSourceAdapter()
    : new PlaceholderLiveAdapter();
}
