import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/shared/button";
import type { PricingTier } from "@/types/product";

type PricingCardsProps = {
  tiers: PricingTier[];
  badgeText: string;
  onCtaLabel?: string;
};

export function PricingCards({
  tiers,
  badgeText,
  onCtaLabel = "Upgrade placeholder",
}: PricingCardsProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {tiers.map((tier) => (
        <div
          key={tier.name}
          className={`surface rounded-[30px] p-6 ${
            tier.featured ? "ring-1 ring-[rgba(124,242,199,0.35)]" : ""
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xl font-semibold text-white">{tier.name}</p>
              <p className="mt-3 text-4xl font-semibold tracking-tight text-white">
                {tier.price}
                <span className="ml-2 text-sm font-normal text-[var(--muted)]">/mo</span>
              </p>
            </div>
            {tier.featured ? <Badge tone="accent">Most active</Badge> : null}
          </div>
          <p className="mt-4 min-h-16 text-sm leading-6 text-[var(--muted)]">
            {tier.description}
          </p>
          <div className="mt-6 flex items-center justify-between">
            <Badge tone="neutral">{badgeText}</Badge>
            <Button variant={tier.featured ? "primary" : "secondary"}>{tier.cta}</Button>
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
            {onCtaLabel}
          </p>
        </div>
      ))}
    </div>
  );
}
