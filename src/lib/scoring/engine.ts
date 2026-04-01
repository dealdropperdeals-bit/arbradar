import { scoringConfig } from "@/lib/scoring/config";
import { clamp } from "@/lib/utils";
import type { OpportunityRecord, ScoreReasons } from "@/types/opportunity";

type ScoreableRecord = Omit<
  OpportunityRecord,
  "opportunityScore" | "riskScore" | "buyScore" | "leadScore" | "scoreReasons" | "recommendedAction"
>;

const salesVelocityMap = {
  slow: 38,
  steady: 66,
  fast: 88,
};

const competitionMap = {
  low: 20,
  medium: 52,
  high: 82,
};

const stockMap = {
  scarce: 84,
  steady: 67,
  deep: 53,
};

const categoryMap: Record<string, number> = {
  Toys: 82,
  Beauty: 74,
  Household: 66,
  Health: 78,
  Seasonal: 71,
  Tools: 76,
  Clearance: 85,
  Baby: 70,
  "Electronics Accessories": 83,
  "Pet Supplies": 68,
};

function normalizeProfit(profit: number) {
  return clamp(profit / 25, 0, 1) * 100;
}

function normalizeMargin(margin: number) {
  return clamp(margin / 65, 0, 1) * 100;
}

function getPriceGapStrength(record: ScoreableRecord) {
  return clamp(
    ((record.estimatedResalePrice - record.currentPrice) / Math.max(record.currentPrice, 1)) * 100,
    0,
    180,
  );
}

function roundScore(value: number) {
  return Math.round(clamp(value, 0, 100));
}

function buildReasons(
  record: ScoreableRecord,
  riskScore: number,
  buyScore: number,
  leadScore: number,
): ScoreReasons {
  const strengths: string[] = [];
  const warnings: string[] = [];
  const explanation: string[] = [];

  if (record.estimatedNetProfit >= 14) {
    strengths.push(`Estimated net profit is ${record.estimatedNetProfit.toFixed(2)} dollars.`);
  }

  if (record.estimatedMarginPercent >= 35) {
    strengths.push(`Margin clears ${record.estimatedMarginPercent.toFixed(1)} percent.`);
  }

  if (record.salesVelocityHint === "fast") {
    strengths.push("Sales velocity looks fast for this category.");
  }

  if (record.competitionLevelHint === "low") {
    strengths.push("Competition pressure looks lighter than average.");
  }

  if (record.stockSignal === "scarce") {
    strengths.push("Stock looks tighter, which can support resale spread.");
  }

  if (record.estimatedMarginPercent < 18) {
    warnings.push("Low-margin warning: spread may disappear after repricing.");
  }

  if (record.competitionLevelHint === "high") {
    warnings.push("Oversaturated warning: multiple sellers may compress resale price.");
  }

  if (record.estimatedNetProfit < 6) {
    warnings.push("Weak confidence warning: thin net profit leaves little room for error.");
  }

  if (record.stockSignal === "deep") {
    warnings.push("Deep stock can mean slower urgency or heavier markdown churn.");
  }

  explanation.push("Opportunity score blends profit, margin, price gap, demand, and stock position.");
  explanation.push("Risk score rises with competition, weak margin, and lower confidence spread.");
  explanation.push("Buy score balances upside against risk penalty for a faster sourcing decision.");
  explanation.push("Lead score summarizes overall sourcing priority for sorting and export.");

  const confidenceHint =
    leadScore >= 75 && riskScore <= 40
      ? "High confidence for a demo-mode sourcing lead."
      : buyScore >= 60
        ? "Moderate confidence. Worth validating comps before buying deeper."
        : "Lower confidence. Treat this as a watchlist or skip candidate.";

  return { strengths, warnings, explanation, confidenceHint };
}

function getRecommendedAction(leadScore: number, riskScore: number) {
  if (leadScore >= scoringConfig.actionThresholds.buy && riskScore <= 42) {
    return "Buy" as const;
  }

  if (leadScore >= scoringConfig.actionThresholds.maybe && riskScore <= 60) {
    return "Maybe" as const;
  }

  if (leadScore >= scoringConfig.actionThresholds.watch) {
    return "Watch" as const;
  }

  return "Skip" as const;
}

export function scoreOpportunityRecord(record: ScoreableRecord): OpportunityRecord {
  const profitSignal = normalizeProfit(record.estimatedNetProfit);
  const marginSignal = normalizeMargin(record.estimatedMarginPercent);
  const priceGapStrength = getPriceGapStrength(record);
  const salesVelocity = salesVelocityMap[record.salesVelocityHint];
  const categoryAttractiveness = categoryMap[record.category] ?? 65;
  const stockSignal = stockMap[record.stockSignal];
  const competitionLevel = competitionMap[record.competitionLevelHint];
  const lowMarginWarning =
    record.estimatedMarginPercent < 18
      ? 85
      : record.estimatedMarginPercent < 28
        ? 55
        : 22;
  const weakConfidence =
    record.estimatedNetProfit < 6 ? 88 : record.estimatedNetProfit < 12 ? 54 : 24;
  const stockFragility =
    record.stockSignal === "deep" ? 64 : record.stockSignal === "steady" ? 44 : 24;
  const categoryVolatility =
    record.category === "Seasonal" ? 66 : record.category === "Clearance" ? 48 : 34;

  const opportunityScore = roundScore(
    profitSignal * scoringConfig.opportunityWeights.netProfit +
      marginSignal * scoringConfig.opportunityWeights.marginPercent +
      priceGapStrength * scoringConfig.opportunityWeights.priceGapStrength +
      salesVelocity * scoringConfig.opportunityWeights.salesVelocity +
      categoryAttractiveness * scoringConfig.opportunityWeights.categoryAttractiveness +
      stockSignal * scoringConfig.opportunityWeights.stockSignal,
  );

  const riskScore = roundScore(
    competitionLevel * scoringConfig.riskWeights.competitionLevel +
      lowMarginWarning * scoringConfig.riskWeights.lowMarginWarning +
      weakConfidence * scoringConfig.riskWeights.weakConfidence +
      stockFragility * scoringConfig.riskWeights.stockFragility +
      categoryVolatility * scoringConfig.riskWeights.categoryVolatility,
  );

  const buyScore = roundScore(
    opportunityScore * scoringConfig.buyWeights.opportunity +
      (100 - riskScore) * scoringConfig.buyWeights.riskPenalty +
      marginSignal * scoringConfig.buyWeights.marginPercent +
      profitSignal * scoringConfig.buyWeights.netProfit,
  );

  const leadScore = roundScore(
    buyScore * scoringConfig.leadWeights.buyScore +
      opportunityScore * scoringConfig.leadWeights.opportunityScore +
      priceGapStrength * scoringConfig.leadWeights.priceGapStrength +
      salesVelocity * scoringConfig.leadWeights.salesVelocity,
  );

  const scoreReasons = buildReasons(record, riskScore, buyScore, leadScore);
  const recommendedAction = getRecommendedAction(leadScore, riskScore);

  return {
    ...record,
    opportunityScore,
    riskScore,
    buyScore,
    leadScore,
    scoreReasons,
    recommendedAction,
  };
}
