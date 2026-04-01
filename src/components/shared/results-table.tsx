"use client";

import Image from "next/image";

import { Button } from "@/components/shared/button";
import { ScorePill } from "@/components/shared/score-pill";
import { formatCurrency, formatPercent } from "@/lib/utils";
import type { OpportunityRecord } from "@/types/opportunity";

type ResultsTableProps = {
  records: OpportunityRecord[];
  selectedId?: string;
  onSelect: (record: OpportunityRecord) => void;
  onToggleSave: (record: OpportunityRecord) => void;
  onToggleHidden: (record: OpportunityRecord) => void;
};

export function ResultsTable({
  records,
  selectedId,
  onSelect,
  onToggleSave,
  onToggleHidden,
}: ResultsTableProps) {
  return (
    <div className="surface overflow-hidden rounded-[28px]">
      <div className="overflow-x-auto">
        <table className="min-w-[1200px] w-full text-left">
          <thead className="border-b border-white/8 bg-white/4 text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
            <tr>
              <th className="px-4 py-4">Product</th>
              <th className="px-4 py-4">Retailer</th>
              <th className="px-4 py-4">Category</th>
              <th className="px-4 py-4">Current Price</th>
              <th className="px-4 py-4">Estimated Resale</th>
              <th className="px-4 py-4">Estimated Net Profit</th>
              <th className="px-4 py-4">Margin %</th>
              <th className="px-4 py-4">Opportunity</th>
              <th className="px-4 py-4">Risk</th>
              <th className="px-4 py-4">Buy Score</th>
              <th className="px-4 py-4">Recommended Action</th>
              <th className="px-4 py-4">Source</th>
              <th className="px-4 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr
                key={record.id}
                className={`border-b border-white/6 transition hover:bg-white/4 ${
                  selectedId === record.id ? "bg-white/5" : ""
                }`}
              >
                <td className="px-4 py-4">
                  <button
                    type="button"
                    className="flex items-center gap-3 text-left"
                    onClick={() => onSelect(record)}
                  >
                    <Image
                      src={record.imageUrl}
                      alt={record.productTitle}
                      width={56}
                      height={56}
                      unoptimized
                      className="h-14 w-14 rounded-2xl border border-white/10 object-cover"
                    />
                    <div>
                      <p className="font-medium text-white">{record.productTitle}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
                        {record.brand} | {record.skuOrIdentifier}
                      </p>
                    </div>
                  </button>
                </td>
                <td className="px-4 py-4 text-sm text-white">{record.retailerName}</td>
                <td className="px-4 py-4 text-sm text-[var(--muted)]">{record.category}</td>
                <td className="px-4 py-4 text-sm text-white">
                  {formatCurrency(record.currentPrice)}
                </td>
                <td className="px-4 py-4 text-sm text-white">
                  {formatCurrency(record.estimatedResalePrice)}
                </td>
                <td className="px-4 py-4 text-sm font-medium text-[var(--accent)]">
                  {formatCurrency(record.estimatedNetProfit)}
                </td>
                <td className="px-4 py-4 text-sm text-white">
                  {formatPercent(record.estimatedMarginPercent)}
                </td>
                <td className="px-4 py-4">
                  <ScorePill label="Opp" value={record.opportunityScore} />
                </td>
                <td className="px-4 py-4">
                  <ScorePill label="Risk" value={record.riskScore} invert />
                </td>
                <td className="px-4 py-4">
                  <ScorePill label="Buy" value={record.buyScore} />
                </td>
                <td className="px-4 py-4">
                  <button
                    type="button"
                    onClick={() => onSelect(record)}
                    className="rounded-full bg-white/6 px-3 py-2 text-xs uppercase tracking-[0.22em] text-white transition hover:bg-white/10"
                  >
                    {record.recommendedAction}
                  </button>
                </td>
                <td className="px-4 py-4 text-sm text-[var(--muted)]">
                  {record.sourceName}
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant={record.saved ? "primary" : "secondary"}
                      onClick={() => onToggleSave(record)}
                    >
                      {record.saved ? "Saved" : "Save"}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onToggleHidden(record)}
                    >
                      {record.hidden ? "Unhide" : "Hide"}
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => onSelect(record)}>
                      Explain
                    </Button>
                    <a
                      href={record.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center justify-center rounded-full border border-white/12 px-4 text-xs uppercase tracking-[0.24em] text-[var(--muted)] transition hover:bg-white/10 hover:text-white"
                    >
                      Open
                    </a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
