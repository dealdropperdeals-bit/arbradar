import type { OpportunityRecord } from "@/types/opportunity";

const headers = [
  "Product",
  "Brand",
  "Retailer",
  "Category",
  "Current Price",
  "Estimated Resale",
  "Estimated Fees",
  "Estimated Shipping",
  "Estimated Net Profit",
  "Margin %",
  "Opportunity Score",
  "Risk Score",
  "Buy Score",
  "Lead Score",
  "Recommended Action",
  "Saved",
  "Hidden",
  "Tags",
  "Notes",
  "Source URL",
];

function escapeCsv(value: string | number | boolean) {
  const normalized = String(value ?? "");
  if (/[",\n]/.test(normalized)) {
    return `"${normalized.replace(/"/g, '""')}"`;
  }

  return normalized;
}

export function exportOpportunitiesToCsv(records: OpportunityRecord[]) {
  const rows = records.map((record) =>
    [
      record.productTitle,
      record.brand,
      record.retailerName,
      record.category,
      record.currentPrice.toFixed(2),
      record.estimatedResalePrice.toFixed(2),
      record.estimatedFees.toFixed(2),
      record.estimatedShippingCost.toFixed(2),
      record.estimatedNetProfit.toFixed(2),
      record.estimatedMarginPercent.toFixed(1),
      record.opportunityScore,
      record.riskScore,
      record.buyScore,
      record.leadScore,
      record.recommendedAction,
      record.saved,
      record.hidden,
      record.tags.join("|"),
      record.notes,
      record.sourceUrl,
    ]
      .map(escapeCsv)
      .join(","),
  );

  return [headers.join(","), ...rows].join("\n");
}
