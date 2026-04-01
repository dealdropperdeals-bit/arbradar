export type ScoreReasons = {
  strengths: string[];
  warnings: string[];
  explanation: string[];
  confidenceHint: string;
};

export type OpportunityRecord = {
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
  estimatedResalePrice: number;
  estimatedFees: number;
  estimatedShippingCost: number;
  estimatedNetProfit: number;
  estimatedMarginPercent: number;
  salesVelocityHint: "slow" | "steady" | "fast";
  competitionLevelHint: "low" | "medium" | "high";
  conditionAssumption: string;
  stockSignal: "scarce" | "steady" | "deep";
  buyScore: number;
  riskScore: number;
  opportunityScore: number;
  leadScore: number;
  scoreReasons: ScoreReasons;
  recommendedAction: "Buy" | "Maybe" | "Watch" | "Skip";
  saved: boolean;
  hidden: boolean;
  tags: string[];
  notes: string;
  createdAt?: string;
  updatedAt?: string;
};

export type ScanRequest = {
  retailers: string[];
  keyword: string;
  category: string;
  minNetProfit: number | null;
  minMarginPercent: number | null;
  maxBuyPrice: number | null;
};

export type DashboardFilters = {
  retailers: string[];
  keyword: string;
  category: string;
  minLeadScore: number | null;
  minNetProfit: number | null;
  minMarginPercent: number | null;
  maxBuyPrice: number | null;
  recommendedAction: string;
  savedOnly: boolean;
  includeHidden: boolean;
  source: string;
  brand: string;
  sortBy: "lead" | "profit" | "margin" | "opportunity" | "risk";
};

export type OpportunityUpdateInput = {
  saved?: boolean;
  hidden?: boolean;
  tags?: string[];
  notes?: string;
};
