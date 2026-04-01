import { clamp } from "@/lib/utils";

export type BaseCatalogItem = {
  id: string;
  productTitle: string;
  brand: string;
  category: string;
  retailerName: string;
  sourceName: string;
  sourceUrl: string;
  imageUrl: string;
  skuOrIdentifier: string;
  currentPrice: number;
  demand: "slow" | "steady" | "fast";
  competition: "high" | "medium" | "low";
  stockSignal: "scarce" | "steady" | "deep";
  categoryMomentum: number;
  resaleMultiplier: number;
};

const demandMap = {
  slow: 40,
  steady: 67,
  fast: 88,
};

const competitionMap = {
  low: 22,
  medium: 52,
  high: 82,
};

const stockMap = {
  scarce: 84,
  steady: 68,
  deep: 56,
};

export function enrichBaseCatalogItem(item: BaseCatalogItem) {
  const estimatedResalePrice = Number(
    (item.currentPrice * item.resaleMultiplier + item.categoryMomentum * 0.12).toFixed(2),
  );
  const estimatedFees = Number((estimatedResalePrice * 0.16).toFixed(2));
  const estimatedShippingCost = Number(
    (4.5 + item.currentPrice * 0.045 + (item.stockSignal === "scarce" ? 0.4 : 0)).toFixed(2),
  );
  const estimatedNetProfit = Number(
    (estimatedResalePrice - item.currentPrice - estimatedFees - estimatedShippingCost).toFixed(2),
  );
  const estimatedMarginPercent = Number(
    clamp((estimatedNetProfit / Math.max(item.currentPrice, 1)) * 100, -50, 220).toFixed(1),
  );

  return {
    estimatedResalePrice,
    estimatedFees,
    estimatedShippingCost,
    estimatedNetProfit,
    estimatedMarginPercent,
    salesVelocityHint: item.demand,
    competitionLevelHint: item.competition,
    conditionAssumption: "New / shelf pull assumed",
    stockSignal: item.stockSignal,
    demandScore: demandMap[item.demand],
    competitionScore: competitionMap[item.competition],
    stockScore: stockMap[item.stockSignal],
  };
}
