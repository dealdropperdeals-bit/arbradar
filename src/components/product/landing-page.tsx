import { Badge } from "@/components/shared/badge";
import { PricingCards } from "@/components/shared/pricing-cards";
import { SectionShell } from "@/components/shared/section-shell";
import { productConfig } from "@/lib/config/product";
import { sharedPlatformConfig } from "@/lib/config/shared-platform";

export function LandingPage() {
  return (
    <main className="pb-16">
      <section className="relative overflow-hidden">
        <div className="grid-glow absolute inset-0 opacity-70" />
        <div className="mx-auto grid min-h-[88vh] w-full max-w-6xl items-center gap-12 px-6 py-20 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-10">
          <div>
            <div className="flex flex-wrap gap-3">
              <Badge tone="accent">{productConfig.landing.betaBadge}</Badge>
              <Badge tone="neutral">Shared scanner template ready</Badge>
            </div>
            <h1 className="mt-8 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              {productConfig.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
              {productConfig.subheadline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/dashboard"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-slate-950 transition hover:bg-[var(--accent-strong)]"
              >
                {productConfig.primaryCta}
              </a>
              <a
                href="#pricing"
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/12 px-6 text-sm font-medium text-white transition hover:bg-white/8"
              >
                {productConfig.secondaryCta}
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {productConfig.landing.socialProof.map((proof) => (
                <span
                  key={proof}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-[var(--muted)]"
                >
                  {proof}
                </span>
              ))}
            </div>
          </div>

          <div className="surface rounded-[34px] p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
              Demo-first sourcing board
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="surface-soft rounded-[24px] p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
                  Sources
                </p>
                <p className="mt-3 text-2xl font-semibold text-white">
                  Walgreens, CVS, Walmart, Target, Home Depot
                </p>
              </div>
              <div className="surface-soft rounded-[24px] p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
                  Workflow
                </p>
                <p className="mt-3 text-2xl font-semibold text-white">
                  Scan, score, save, export
                </p>
              </div>
            </div>
            <div className="mt-4 surface-soft rounded-[24px] p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
                Shared ops contact
              </p>
              <p className="mt-3 text-lg font-medium text-white">
                {sharedPlatformConfig.supportEmail}
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                This value lives in one config location so support, billing, and footer
                copy can stay aligned across all 5 scanners until the management-company
                email is ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionShell
        eyebrow="Features"
        title="A scanner workflow that feels launch-ready, not like a toy demo"
        description="Every major section in this page is built from shared structures and config-driven content so the next scanner gets speed and consistency by default."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {productConfig.landing.features.map((feature) => (
            <div key={feature.title} className="surface rounded-[28px] p-6">
              <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Use Cases"
        title="Built for people who buy inventory under time pressure"
        description="Retail arbitrage sellers, online arbitrage buyers, eBay flippers, Amazon resellers, and sourcing teams all need a fast way to decide what deserves capital now."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {productConfig.landing.useCases.map((item) => (
            <div key={item.title} className="surface rounded-[28px] p-6">
              <p className="text-lg font-semibold text-white">{item.title}</p>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Pricing"
        title="Simple beta pricing placeholders, ready for later billing"
        description="The pricing structure is shared across scanners so tiers can stay consistent while names, copy, and positioning are swapped from config."
      >
        <div id="pricing">
          <PricingCards
            tiers={productConfig.pricing}
            badgeText={productConfig.landing.betaBadge}
          />
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="FAQ"
        title="Built for launch velocity and cleaner future cloning"
        description="The goal is one dependable pattern repeated across 5 scanners, not 5 unrelated codebases."
      >
        <div className="grid gap-4">
          {productConfig.landing.faq.map((item) => (
            <div key={item.question} className="surface rounded-[24px] p-6">
              <h3 className="text-lg font-semibold text-white">{item.question}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </SectionShell>

      <footer className="mx-auto mt-12 w-full max-w-6xl px-6 sm:px-8 lg:px-10">
        <div className="surface flex flex-col gap-6 rounded-[30px] px-6 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">{productConfig.productName}</p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Domain placeholder: {productConfig.domainPlaceholder}
            </p>
          </div>
          <div className="text-sm text-[var(--muted)]">
            Shared support, billing, and contact email: {sharedPlatformConfig.supportEmail}
          </div>
        </div>
      </footer>
    </main>
  );
}
