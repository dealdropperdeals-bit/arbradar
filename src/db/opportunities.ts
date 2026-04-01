import { db } from "@/db/client";
import { resolveSourceAdapter } from "@/lib/sources";
import type {
  OpportunityRecord,
  OpportunityUpdateInput,
  ScanRequest,
  ScoreReasons,
} from "@/types/opportunity";

type OpportunityRow = {
  id: string;
  product_title: string;
  brand: string;
  category: string;
  retailer_name: string;
  source_name: string;
  source_url: string;
  image_url: string;
  sku_or_identifier: string;
  current_price: number;
  estimated_resale_price: number;
  estimated_fees: number;
  estimated_shipping_cost: number;
  estimated_net_profit: number;
  estimated_margin_percent: number;
  sales_velocity_hint: OpportunityRecord["salesVelocityHint"];
  competition_level_hint: OpportunityRecord["competitionLevelHint"];
  condition_assumption: string;
  stock_signal: OpportunityRecord["stockSignal"];
  buy_score: number;
  risk_score: number;
  opportunity_score: number;
  lead_score: number;
  score_reasons: string;
  recommended_action: OpportunityRecord["recommendedAction"];
  saved: number;
  hidden: number;
  tags: string;
  notes: string;
  created_at: string;
  updated_at: string;
};

function normalizeRow(row: OpportunityRow): OpportunityRecord {
  return {
    id: row.id,
    productTitle: row.product_title,
    brand: row.brand,
    category: row.category,
    retailerName: row.retailer_name,
    sourceName: row.source_name,
    sourceUrl: row.source_url,
    imageUrl: row.image_url,
    skuOrIdentifier: row.sku_or_identifier,
    currentPrice: row.current_price,
    estimatedResalePrice: row.estimated_resale_price,
    estimatedFees: row.estimated_fees,
    estimatedShippingCost: row.estimated_shipping_cost,
    estimatedNetProfit: row.estimated_net_profit,
    estimatedMarginPercent: row.estimated_margin_percent,
    salesVelocityHint: row.sales_velocity_hint,
    competitionLevelHint: row.competition_level_hint,
    conditionAssumption: row.condition_assumption,
    stockSignal: row.stock_signal,
    buyScore: row.buy_score,
    riskScore: row.risk_score,
    opportunityScore: row.opportunity_score,
    leadScore: row.lead_score,
    scoreReasons: JSON.parse(row.score_reasons) as ScoreReasons,
    recommendedAction: row.recommended_action,
    saved: Boolean(row.saved),
    hidden: Boolean(row.hidden),
    tags: JSON.parse(row.tags) as string[],
    notes: row.notes ?? "",
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function toParams(record: OpportunityRecord, existing?: OpportunityRecord) {
  return {
    id: record.id,
    product_title: record.productTitle,
    brand: record.brand,
    category: record.category,
    retailer_name: record.retailerName,
    source_name: record.sourceName,
    source_url: record.sourceUrl,
    image_url: record.imageUrl,
    sku_or_identifier: record.skuOrIdentifier,
    current_price: record.currentPrice,
    estimated_resale_price: record.estimatedResalePrice,
    estimated_fees: record.estimatedFees,
    estimated_shipping_cost: record.estimatedShippingCost,
    estimated_net_profit: record.estimatedNetProfit,
    estimated_margin_percent: record.estimatedMarginPercent,
    sales_velocity_hint: record.salesVelocityHint,
    competition_level_hint: record.competitionLevelHint,
    condition_assumption: record.conditionAssumption,
    stock_signal: record.stockSignal,
    buy_score: record.buyScore,
    risk_score: record.riskScore,
    opportunity_score: record.opportunityScore,
    lead_score: record.leadScore,
    score_reasons: JSON.stringify(record.scoreReasons),
    recommended_action: record.recommendedAction,
    saved: existing?.saved ? 1 : 0,
    hidden: existing?.hidden ? 1 : 0,
    tags: JSON.stringify(existing?.tags ?? record.tags),
    notes: existing?.notes ?? record.notes,
  };
}

const listStatement = db.prepare(`
  SELECT *
  FROM opportunities
  ORDER BY lead_score DESC, estimated_net_profit DESC
`);

const findStatement = db.prepare(`
  SELECT *
  FROM opportunities
  WHERE id = ?
`);

const upsertStatement = db.prepare(`
  INSERT INTO opportunities (
    id, product_title, brand, category, retailer_name, source_name, source_url, image_url,
    sku_or_identifier, current_price, estimated_resale_price, estimated_fees,
    estimated_shipping_cost, estimated_net_profit, estimated_margin_percent,
    sales_velocity_hint, competition_level_hint, condition_assumption, stock_signal,
    buy_score, risk_score, opportunity_score, lead_score, score_reasons,
    recommended_action, saved, hidden, tags, notes, created_at, updated_at
  ) VALUES (
    @id, @product_title, @brand, @category, @retailer_name, @source_name, @source_url, @image_url,
    @sku_or_identifier, @current_price, @estimated_resale_price, @estimated_fees,
    @estimated_shipping_cost, @estimated_net_profit, @estimated_margin_percent,
    @sales_velocity_hint, @competition_level_hint, @condition_assumption, @stock_signal,
    @buy_score, @risk_score, @opportunity_score, @lead_score, @score_reasons,
    @recommended_action, @saved, @hidden, @tags, @notes, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
  )
  ON CONFLICT(id) DO UPDATE SET
    product_title = excluded.product_title,
    brand = excluded.brand,
    category = excluded.category,
    retailer_name = excluded.retailer_name,
    source_name = excluded.source_name,
    source_url = excluded.source_url,
    image_url = excluded.image_url,
    sku_or_identifier = excluded.sku_or_identifier,
    current_price = excluded.current_price,
    estimated_resale_price = excluded.estimated_resale_price,
    estimated_fees = excluded.estimated_fees,
    estimated_shipping_cost = excluded.estimated_shipping_cost,
    estimated_net_profit = excluded.estimated_net_profit,
    estimated_margin_percent = excluded.estimated_margin_percent,
    sales_velocity_hint = excluded.sales_velocity_hint,
    competition_level_hint = excluded.competition_level_hint,
    condition_assumption = excluded.condition_assumption,
    stock_signal = excluded.stock_signal,
    buy_score = excluded.buy_score,
    risk_score = excluded.risk_score,
    opportunity_score = excluded.opportunity_score,
    lead_score = excluded.lead_score,
    score_reasons = excluded.score_reasons,
    recommended_action = excluded.recommended_action,
    saved = excluded.saved,
    hidden = excluded.hidden,
    tags = excluded.tags,
    notes = excluded.notes,
    updated_at = CURRENT_TIMESTAMP
`);

const updateStatement = db.prepare(`
  UPDATE opportunities
  SET saved = @saved,
      hidden = @hidden,
      tags = @tags,
      notes = @notes,
      updated_at = CURRENT_TIMESTAMP
  WHERE id = @id
`);

export async function listOpportunities() {
  const rows = listStatement.all() as OpportunityRow[];
  return rows.map(normalizeRow);
}

export async function ensureDefaultScan() {
  const count = db
    .prepare("SELECT COUNT(*) as count FROM opportunities")
    .get() as { count: number };

  if (count.count > 0) {
    return listOpportunities();
  }

  return runScannerScan({
    retailers: [],
    keyword: "",
    category: "",
    minNetProfit: null,
    minMarginPercent: null,
    maxBuyPrice: null,
  });
}

export async function runScannerScan(input: ScanRequest) {
  const adapter = resolveSourceAdapter();
  const records = await adapter.scan(input);
  const existingMap = new Map((await listOpportunities()).map((record) => [record.id, record]));
  const transaction = db.transaction((items: OpportunityRecord[]) => {
    for (const record of items) {
      upsertStatement.run(toParams(record, existingMap.get(record.id)));
    }
  });

  transaction(records);
  return listOpportunities();
}

export async function updateOpportunity(id: string, input: OpportunityUpdateInput) {
  const existing = findStatement.get(id) as OpportunityRow | undefined;

  if (!existing) {
    throw new Error("Opportunity not found.");
  }

  const normalized = normalizeRow(existing);
  updateStatement.run({
    id,
    saved: (input.saved ?? normalized.saved) ? 1 : 0,
    hidden: (input.hidden ?? normalized.hidden) ? 1 : 0,
    tags: JSON.stringify(input.tags ?? normalized.tags),
    notes: input.notes ?? normalized.notes,
  });

  const updated = findStatement.get(id) as OpportunityRow;
  return normalizeRow(updated);
}
