"use client";

import { useState } from "react";

import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import { ScorePill } from "@/components/shared/score-pill";
import { formatCurrency, formatPercent } from "@/lib/utils";
import type { OpportunityRecord } from "@/types/opportunity";

type ProductDetailsDrawerProps = {
  record: OpportunityRecord | null;
  onClose: () => void;
  onPersist: (input: { id: string; tags: string[]; notes: string }) => void;
};

export function ProductDetailsDrawer({
  record,
  onClose,
  onPersist,
}: ProductDetailsDrawerProps) {
  if (!record) {
    return null;
  }

  return (
    <ProductDetailsDrawerContent
      key={record.id}
      record={record}
      onClose={onClose}
      onPersist={onPersist}
    />
  );
}

type ProductDetailsDrawerContentProps = {
  record: OpportunityRecord;
  onClose: () => void;
  onPersist: (input: { id: string; tags: string[]; notes: string }) => void;
};

function ProductDetailsDrawerContent({
  record,
  onClose,
  onPersist,
}: ProductDetailsDrawerContentProps) {
  const [noteDraft, setNoteDraft] = useState(record.notes ?? "");
  const [tagDraft, setTagDraft] = useState(record.tags.join(", "));
  const tags = tagDraft
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  return (
    <div className="fixed inset-y-0 right-0 z-40 w-full max-w-xl border-l border-white/10 bg-[rgba(6,12,22,0.98)] p-6 shadow-2xl backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="accent">{record.recommendedAction}</Badge>
            {record.saved ? <Badge tone="success">Saved</Badge> : null}
            {record.hidden ? <Badge tone="warning">Hidden</Badge> : null}
          </div>
          <h3 className="mt-4 text-2xl font-semibold text-white">{record.productTitle}</h3>
          <p className="mt-2 text-sm text-[var(--muted)]">
            {record.brand} | {record.retailerName} | {record.category}
          </p>
        </div>
        <Button variant="ghost" onClick={onClose}>
          Close
        </Button>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <ScorePill label="Opportunity" value={record.opportunityScore} />
        <ScorePill label="Risk" value={record.riskScore} invert />
        <ScorePill label="Buy" value={record.buyScore} />
        <ScorePill label="Lead" value={record.leadScore} />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="surface-soft rounded-[22px] p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">Spread</p>
          <p className="mt-2 text-xl font-semibold text-white">
            {formatCurrency(record.estimatedResalePrice - record.currentPrice)}
          </p>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Buy at {formatCurrency(record.currentPrice)} and target{" "}
            {formatCurrency(record.estimatedResalePrice)}.
          </p>
        </div>
        <div className="surface-soft rounded-[22px] p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
            Margin warning
          </p>
          <p className="mt-2 text-xl font-semibold text-white">
            {formatPercent(record.estimatedMarginPercent)}
          </p>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Net profit estimate is {formatCurrency(record.estimatedNetProfit)} after
            fees and shipping.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div className="surface-soft rounded-[22px] p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
            Why this score?
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white">
            {record.scoreReasons.strengths.map((reason) => (
              <li key={reason}>* {reason}</li>
            ))}
          </ul>
          <ul className="mt-4 space-y-2 text-sm text-[var(--warning)]">
            {record.scoreReasons.warnings.map((warning) => (
              <li key={warning}>* {warning}</li>
            ))}
          </ul>
        </div>

        <div className="surface-soft rounded-[22px] p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
            Confidence hint
          </p>
          <p className="mt-3 text-sm leading-6 text-white">
            {record.scoreReasons.confidenceHint}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
            {record.scoreReasons.explanation.map((item) => (
              <li key={item}>* {item}</li>
            ))}
          </ul>
        </div>

        <div className="surface-soft rounded-[22px] p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">Tags</p>
          <input
            value={tagDraft}
            onChange={(event) => setTagDraft(event.target.value)}
            placeholder="clearance, replens, weekend-run"
            className="mt-3 w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
          />
          <p className="mt-2 text-xs text-[var(--muted)]">Comma separated tags.</p>
        </div>

        <div className="surface-soft rounded-[22px] p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">Notes</p>
          <textarea
            value={noteDraft}
            onChange={(event) => setNoteDraft(event.target.value)}
            rows={5}
            placeholder="Add sourcing notes, comp checks, aisle notes..."
            className="mt-3 w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-[var(--accent)]"
          />
          <div className="mt-4 flex justify-end">
            <Button onClick={() => onPersist({ id: record.id, tags, notes: noteDraft })}>
              Save note and tags
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
