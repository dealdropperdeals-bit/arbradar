"use client";

import { startTransition, useState } from "react";

import { DashboardShell } from "@/components/shared/dashboard-shell";
import { EmptyState } from "@/components/shared/empty-state";
import { FilterBar } from "@/components/shared/filter-bar";
import { ProductDetailsDrawer } from "@/components/shared/product-details-drawer";
import { ResultsTable } from "@/components/shared/results-table";
import { SummaryCard } from "@/components/shared/summary-card";
import { UpgradeModal } from "@/components/shared/upgrade-modal";
import { trackProductEvent } from "@/lib/analytics";
import { productConfig } from "@/lib/config/product";
import type {
  DashboardFilters,
  OpportunityRecord,
  OpportunityUpdateInput,
} from "@/types/opportunity";

type DashboardAppProps = {
  initialRecords: OpportunityRecord[];
};

const defaultFilters: DashboardFilters = {
  retailers: [productConfig.defaultRetailer],
  keyword: "",
  category: productConfig.defaultCategory,
  minLeadScore: null,
  minNetProfit: null,
  minMarginPercent: null,
  maxBuyPrice: null,
  recommendedAction: "",
  savedOnly: false,
  includeHidden: false,
  source: "",
  brand: "",
  sortBy: "lead",
};

function applyFilters(records: OpportunityRecord[], filters: DashboardFilters) {
  const output = records
    .filter((record) =>
      filters.retailers.length ? filters.retailers.includes(record.retailerName) : true,
    )
    .filter((record) =>
      filters.keyword
        ? `${record.productTitle} ${record.brand} ${record.category}`
            .toLowerCase()
            .includes(filters.keyword.toLowerCase())
        : true,
    )
    .filter((record) =>
      filters.category ? record.category === filters.category : true,
    )
    .filter((record) =>
      filters.minLeadScore !== null ? record.leadScore >= filters.minLeadScore : true,
    )
    .filter((record) =>
      filters.minNetProfit !== null
        ? record.estimatedNetProfit >= filters.minNetProfit
        : true,
    )
    .filter((record) =>
      filters.minMarginPercent !== null
        ? record.estimatedMarginPercent >= filters.minMarginPercent
        : true,
    )
    .filter((record) =>
      filters.maxBuyPrice !== null ? record.currentPrice <= filters.maxBuyPrice : true,
    )
    .filter((record) =>
      filters.recommendedAction
        ? record.recommendedAction === filters.recommendedAction
        : true,
    )
    .filter((record) => (filters.savedOnly ? record.saved : true))
    .filter((record) => (filters.includeHidden ? true : !record.hidden))
    .filter((record) => (filters.source ? record.sourceName === filters.source : true))
    .filter((record) => (filters.brand ? record.brand === filters.brand : true));

  output.sort((left, right) => {
    switch (filters.sortBy) {
      case "profit":
        return right.estimatedNetProfit - left.estimatedNetProfit;
      case "margin":
        return right.estimatedMarginPercent - left.estimatedMarginPercent;
      case "opportunity":
        return right.opportunityScore - left.opportunityScore;
      case "risk":
        return left.riskScore - right.riskScore;
      case "lead":
      default:
        return right.leadScore - left.leadScore;
    }
  });

  return output;
}

export function DashboardApp({ initialRecords }: DashboardAppProps) {
  const [records, setRecords] = useState(initialRecords);
  const [filters, setFilters] = useState<DashboardFilters>(defaultFilters);
  const [selectedId, setSelectedId] = useState<string | null>(initialRecords[0]?.id ?? null);
  const [isScanning, setIsScanning] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [upgradeOpen, setUpgradeOpen] = useState(false);

  const selectedRecord = records.find((record) => record.id === selectedId) ?? null;
  const filteredRecords = applyFilters(records, filters);
  const retailers = Array.from(new Set(records.map((record) => record.retailerName))).sort();
  const categories = Array.from(new Set(records.map((record) => record.category))).sort();
  const brands = Array.from(new Set(records.map((record) => record.brand))).sort();
  const sources = Array.from(new Set(records.map((record) => record.sourceName))).sort();

  async function patchRecord(id: string, input: OpportunityUpdateInput) {
    const response = await fetch(`/api/opportunities/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    if (!response.ok) {
      throw new Error("Failed to update opportunity.");
    }

    const payload = (await response.json()) as { record: OpportunityRecord };
    startTransition(() => {
      setRecords((current) =>
        current.map((record) => (record.id === payload.record.id ? payload.record : record)),
      );
    });
  }

  async function handleScan() {
    try {
      setIsScanning(true);
      setMessage(null);
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          retailers: filters.retailers,
          keyword: filters.keyword,
          category: filters.category,
          minNetProfit: filters.minNetProfit,
          minMarginPercent: filters.minMarginPercent,
          maxBuyPrice: filters.maxBuyPrice,
        }),
      });

      if (!response.ok) {
        throw new Error("Scan failed.");
      }

      const payload = (await response.json()) as { records: OpportunityRecord[] };
      startTransition(() => {
        setRecords(payload.records);
        setSelectedId(payload.records[0]?.id ?? null);
      });
      setMessage(`Scan complete: ${payload.records.length} opportunities loaded.`);
      trackProductEvent("scan_completed", { records: payload.records.length });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Scan failed.");
    } finally {
      setIsScanning(false);
    }
  }

  async function handleExport(scope: "current" | "saved" | "all") {
    const ids =
      scope === "current" ? filteredRecords.map((record) => record.id).join(",") : "";
    const params = new URLSearchParams({ scope });
    if (ids) {
      params.set("ids", ids);
    }
    window.location.href = `/api/export?${params.toString()}`;
    trackProductEvent("export_triggered", { scope, count: filteredRecords.length });
  }

  const summary = {
    total: records.length,
    buyNow: records.filter((record) => record.recommendedAction === "Buy").length,
    watchlist: records.filter((record) => record.recommendedAction === "Watch").length,
    highMargin: records.filter((record) => record.estimatedMarginPercent >= 35).length,
    saved: records.filter((record) => record.saved).length,
  };

  return (
    <>
      <DashboardShell
        title={productConfig.productName}
        subtitle={productConfig.shortDescription}
        supportEmail={productConfig.supportEmail}
        onUpgradeClick={() => setUpgradeOpen(true)}
      >
        <div className="grid gap-4 lg:grid-cols-5">
          <SummaryCard
            label="Total scanned"
            value={String(summary.total)}
            hint="Persisted opportunities in the local scanner board"
          />
          <SummaryCard
            label="Buy now"
            value={String(summary.buyNow)}
            hint="Highest-priority leads with better upside and lower risk"
          />
          <SummaryCard
            label="Watchlist"
            value={String(summary.watchlist)}
            hint="Worth monitoring but not automatic buys yet"
          />
          <SummaryCard
            label="High margin"
            value={String(summary.highMargin)}
            hint="Products clearing the stronger margin threshold"
          />
          <SummaryCard
            label="Saved"
            value={String(summary.saved)}
            hint="Products you marked for follow-up or export"
          />
        </div>

        <FilterBar
          filters={filters}
          retailers={retailers}
          categories={categories}
          brands={brands}
          sources={sources}
          isScanning={isScanning}
          onRetailerToggle={(retailer) =>
            setFilters((current) => ({
              ...current,
              retailers: current.retailers.includes(retailer)
                ? current.retailers.filter((item) => item !== retailer)
                : [...current.retailers, retailer],
            }))
          }
          onChange={(patch) => setFilters((current) => ({ ...current, ...patch }))}
          onScan={handleScan}
          onExport={handleExport}
        />

        {message ? (
          <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-[var(--muted)]">
            {message}
          </div>
        ) : null}

        {filteredRecords.length ? (
          <ResultsTable
            records={filteredRecords}
            selectedId={selectedId ?? undefined}
            onSelect={(record) => setSelectedId(record.id)}
            onToggleSave={async (record) => {
              await patchRecord(record.id, { saved: !record.saved });
              trackProductEvent("save_toggled", { saved: !record.saved });
            }}
            onToggleHidden={async (record) => {
              await patchRecord(record.id, { hidden: !record.hidden });
              trackProductEvent("hide_toggled", { hidden: !record.hidden });
            }}
          />
        ) : (
          <EmptyState
            title="No opportunities match the current view"
            description="Adjust the lead filters, include hidden items, or rerun the scan with a broader retailer or category mix."
            cta="Run a wider scan"
            onClick={handleScan}
          />
        )}
      </DashboardShell>

      <ProductDetailsDrawer
        key={selectedRecord?.id ?? "empty"}
        record={selectedRecord}
        onClose={() => setSelectedId(null)}
        onPersist={async ({ id, tags, notes }) => {
          await patchRecord(id, { tags, notes });
          setMessage("Notes and tags saved.");
          trackProductEvent("details_saved", { id });
        }}
      />

      <UpgradeModal
        open={upgradeOpen}
        pricing={productConfig.pricing}
        supportEmail={productConfig.supportEmail}
        badgeText={productConfig.landing.betaBadge}
        onClose={() => setUpgradeOpen(false)}
      />
    </>
  );
}
