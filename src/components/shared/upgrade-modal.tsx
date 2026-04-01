"use client";

import { PricingCards } from "@/components/shared/pricing-cards";
import { Button } from "@/components/shared/button";
import type { PricingTier } from "@/types/product";

type UpgradeModalProps = {
  open: boolean;
  pricing: PricingTier[];
  supportEmail: string;
  badgeText: string;
  onClose: () => void;
};

export function UpgradeModal({
  open,
  pricing,
  supportEmail,
  badgeText,
  onClose,
}: UpgradeModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(4,8,16,0.74)] p-4 backdrop-blur-sm">
      <div className="surface max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[32px] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
              Upgrade placeholder
            </p>
            <h3 className="mt-3 text-3xl font-semibold text-white">
              Beta pricing is wired for future billing
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">
              This scanner keeps pricing and upgrade UI in place now so the full
              5-product family can add billing later without a redesign. For now,
              use {supportEmail} as the shared contact for support, billing, and
              beta access.
            </p>
          </div>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
        </div>
        <div className="mt-8">
          <PricingCards tiers={pricing} badgeText={badgeText} />
        </div>
      </div>
    </div>
  );
}
