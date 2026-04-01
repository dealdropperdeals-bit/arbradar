import { getDemoCatalog } from "@/lib/demo/catalog";
import type { SourceAdapter } from "@/lib/sources/types";
import type { ScanRequest } from "@/types/opportunity";

export class DemoSourceAdapter implements SourceAdapter {
  name = "demo-retailer-adapter";
  mode = "demo" as const;

  async scan(input: ScanRequest) {
    const keyword = input.keyword.trim().toLowerCase();
    const category = input.category.trim().toLowerCase();
    const retailerSet = new Set(input.retailers);

    return getDemoCatalog()
      .filter((record) => (retailerSet.size ? retailerSet.has(record.retailerName) : true))
      .filter((record) =>
        keyword
          ? `${record.productTitle} ${record.brand} ${record.category}`
              .toLowerCase()
              .includes(keyword)
          : true,
      )
      .filter((record) =>
        category ? record.category.toLowerCase().includes(category) : true,
      )
      .filter((record) =>
        input.minNetProfit !== null ? record.estimatedNetProfit >= input.minNetProfit : true,
      )
      .filter((record) =>
        input.minMarginPercent !== null
          ? record.estimatedMarginPercent >= input.minMarginPercent
          : true,
      )
      .filter((record) =>
        input.maxBuyPrice !== null ? record.currentPrice <= input.maxBuyPrice : true,
      )
      .sort((left, right) => right.leadScore - left.leadScore);
  }
}
