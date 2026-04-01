export const scoringConfig = {
  opportunityWeights: {
    netProfit: 0.28,
    marginPercent: 0.2,
    priceGapStrength: 0.16,
    salesVelocity: 0.14,
    categoryAttractiveness: 0.12,
    stockSignal: 0.1,
  },
  riskWeights: {
    competitionLevel: 0.3,
    lowMarginWarning: 0.25,
    weakConfidence: 0.2,
    stockFragility: 0.15,
    categoryVolatility: 0.1,
  },
  buyWeights: {
    opportunity: 0.45,
    riskPenalty: 0.25,
    marginPercent: 0.15,
    netProfit: 0.15,
  },
  leadWeights: {
    buyScore: 0.45,
    opportunityScore: 0.25,
    priceGapStrength: 0.15,
    salesVelocity: 0.15,
  },
  actionThresholds: {
    buy: 78,
    maybe: 62,
    watch: 50,
  },
};
