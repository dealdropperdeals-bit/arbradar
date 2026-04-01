"use client";

import { Button } from "@/components/shared/button";
import type { DashboardFilters } from "@/types/opportunity";

type FilterBarProps = {
  filters: DashboardFilters;
  retailers: string[];
  categories: string[];
  brands: string[];
  sources: string[];
  isScanning: boolean;
  onRetailerToggle: (retailer: string) => void;
  onChange: (patch: Partial<DashboardFilters>) => void;
  onScan: () => void;
  onExport: (scope: "current" | "saved" | "all") => void;
};

function parseNumeric(value: string) {
  if (!value.trim()) {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function FilterBar({
  filters,
  retailers,
  categories,
  brands,
  sources,
  isScanning,
  onRetailerToggle,
  onChange,
  onScan,
  onExport,
}: FilterBarProps) {
  return (
    <section className="surface rounded-[28px] p-5">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
              Scan controls
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white">
              Tune the scan, then narrow the board
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => onExport("current")}>
              Export current
            </Button>
            <Button variant="secondary" onClick={() => onExport("saved")}>
              Export saved
            </Button>
            <Button variant="secondary" onClick={() => onExport("all")}>
              Export all
            </Button>
            <Button onClick={onScan} disabled={isScanning}>
              {isScanning ? "Scanning..." : "Run scan"}
            </Button>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
            Retailers
          </p>
          <div className="flex flex-wrap gap-2">
            {retailers.map((retailer) => {
              const active = filters.retailers.includes(retailer);
              return (
                <button
                  key={retailer}
                  type="button"
                  onClick={() => onRetailerToggle(retailer)}
                  className={`rounded-full border px-4 py-2 text-sm transition ${
                    active
                      ? "border-transparent bg-[var(--accent)] text-slate-950"
                      : "border-white/12 bg-white/5 text-[var(--muted)] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {retailer}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <label className="text-sm text-[var(--muted)]">
            Keyword
            <input
              value={filters.keyword}
              onChange={(event) => onChange({ keyword: event.target.value })}
              placeholder="charger, toys, serum..."
              className="mt-2 w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
            />
          </label>
          <label className="text-sm text-[var(--muted)]">
            Category
            <select
              value={filters.category}
              onChange={(event) => onChange({ category: event.target.value })}
              className="mt-2 w-full rounded-2xl border border-white/12 bg-[var(--surface)] px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
            >
              <option value="">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm text-[var(--muted)]">
            Min profit
            <input
              type="number"
              value={filters.minNetProfit ?? ""}
              onChange={(event) =>
                onChange({ minNetProfit: parseNumeric(event.target.value) })
              }
              placeholder="8"
              className="mt-2 w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
            />
          </label>
          <label className="text-sm text-[var(--muted)]">
            Min margin %
            <input
              type="number"
              value={filters.minMarginPercent ?? ""}
              onChange={(event) =>
                onChange({ minMarginPercent: parseNumeric(event.target.value) })
              }
              placeholder="25"
              className="mt-2 w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
            />
          </label>
          <label className="text-sm text-[var(--muted)]">
            Max buy price
            <input
              type="number"
              value={filters.maxBuyPrice ?? ""}
              onChange={(event) =>
                onChange({ maxBuyPrice: parseNumeric(event.target.value) })
              }
              placeholder="30"
              className="mt-2 w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
            />
          </label>
          <label className="text-sm text-[var(--muted)]">
            Min lead score
            <input
              type="number"
              value={filters.minLeadScore ?? ""}
              onChange={(event) =>
                onChange({ minLeadScore: parseNumeric(event.target.value) })
              }
              placeholder="60"
              className="mt-2 w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
            />
          </label>
          <label className="text-sm text-[var(--muted)]">
            Recommended action
            <select
              value={filters.recommendedAction}
              onChange={(event) =>
                onChange({ recommendedAction: event.target.value })
              }
              className="mt-2 w-full rounded-2xl border border-white/12 bg-[var(--surface)] px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
            >
              <option value="">All actions</option>
              <option value="Buy">Buy</option>
              <option value="Maybe">Maybe</option>
              <option value="Watch">Watch</option>
              <option value="Skip">Skip</option>
            </select>
          </label>
          <label className="text-sm text-[var(--muted)]">
            Sort by
            <select
              value={filters.sortBy}
              onChange={(event) =>
                onChange({ sortBy: event.target.value as DashboardFilters["sortBy"] })
              }
              className="mt-2 w-full rounded-2xl border border-white/12 bg-[var(--surface)] px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
            >
              <option value="lead">Lead score</option>
              <option value="profit">Net profit</option>
              <option value="margin">Margin</option>
              <option value="opportunity">Opportunity</option>
              <option value="risk">Risk</option>
            </select>
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <label className="text-sm text-[var(--muted)]">
            Source
            <select
              value={filters.source}
              onChange={(event) => onChange({ source: event.target.value })}
              className="mt-2 w-full rounded-2xl border border-white/12 bg-[var(--surface)] px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
            >
              <option value="">All sources</option>
              {sources.map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm text-[var(--muted)]">
            Brand
            <select
              value={filters.brand}
              onChange={(event) => onChange({ brand: event.target.value })}
              className="mt-2 w-full rounded-2xl border border-white/12 bg-[var(--surface)] px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
            >
              <option value="">All brands</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-sm text-[var(--muted)]">
            <input
              type="checkbox"
              checked={filters.savedOnly}
              onChange={(event) => onChange({ savedOnly: event.target.checked })}
            />
            Saved only
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-sm text-[var(--muted)]">
            <input
              type="checkbox"
              checked={filters.includeHidden}
              onChange={(event) => onChange({ includeHidden: event.target.checked })}
            />
            Include hidden
          </label>
        </div>
      </div>
    </section>
  );
}
