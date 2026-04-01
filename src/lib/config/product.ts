import { sharedPlatformConfig } from "@/lib/config/shared-platform";
import type { ProductConfig } from "@/types/product";

export const productConfig: ProductConfig = {
  productName: "Retail Arbitrage Scanner",
  productSlug: "retail-arbitrage-scanner",
  productTagline: "Find retail products worth reselling in minutes",
  shortDescription:
    "Scan retailer opportunities, estimate resale margin, and prioritize products most likely to make money.",
  headline: "Find retail products worth reselling in minutes",
  subheadline:
    "Scan retailer opportunities, estimate resale margin, and focus on the products with the strongest spread, confidence, and buy priority.",
  primaryCta: "Start scanning opportunities",
  secondaryCta: "View live demo dashboard",
  supportEmail: sharedPlatformConfig.supportEmail,
  billingEmail: sharedPlatformConfig.billingEmail,
  contactEmail: sharedPlatformConfig.contactEmail,
  domainPlaceholder:
    process.env.NEXT_PUBLIC_PRODUCT_DOMAIN ?? "retailarbitragescanner.com",
  defaultRetailer: "Walmart",
  defaultCategory: "Clearance",
  exportPrefix: "retail-arbitrage-opportunities",
  entityLabels: {
    singular: "opportunity",
    plural: "opportunities",
  },
  scoreLabels: {
    opportunity: "Opportunity Score",
    risk: "Risk Score",
    buy: "Buy Score",
    lead: "Lead Score",
  },
  seo: {
    title: "Retail Arbitrage Scanner | Find resale opportunities faster",
    description:
      "Scan retail products, estimate resale value, score opportunities, save product leads, and export the strongest retail arbitrage buys.",
  },
  pricing: [
    {
      name: "Starter",
      price: "$29",
      description: "Beta placeholder pricing for solo sourcing and side-hustle flips.",
      cta: "Join Starter beta",
    },
    {
      name: "Pro",
      price: "$79",
      description: "Beta placeholder pricing for higher-volume scanning and workflow speed.",
      cta: "Join Pro beta",
      featured: true,
    },
    {
      name: "Team",
      price: "$199",
      description: "Beta placeholder pricing for sourcing teams and multi-buyer ops.",
      cta: "Join Team beta",
    },
  ],
  landing: {
    betaBadge: "Beta placeholder pricing",
    socialProof: [
      "Built for retail arbitrage sellers",
      "Demo-ready from day one",
      "Structured to clone into the other 4 scanners",
    ],
    features: [
      {
        title: "Scan multiple retailers in one pass",
        description:
          "Normalize retail opportunities from Walmart, Target, Walgreens, CVS, and Home Depot behind one reusable source adapter pattern.",
      },
      {
        title: "Estimate margin before you buy",
        description:
          "See resale spread, fees, shipping, and practical score explanations without pretending to offer magic black-box comp science.",
      },
      {
        title: "Run a real sourcing workflow",
        description:
          "Save leads, hide dead inventory, tag products, add notes, and export filtered CSVs in a compact workstation-style dashboard.",
      },
    ],
    useCases: [
      {
        title: "Retail store walks",
        description:
          "Find the best buy-now candidates before you commit budget in the aisle.",
      },
      {
        title: "Online sourcing sweeps",
        description:
          "Scan by keyword or category and quickly isolate realistic opportunities.",
      },
      {
        title: "Team scouting ops",
        description:
          "Reuse the same scan-and-score workflow across VAs, scouts, and buyers.",
      },
    ],
    faq: [
      {
        question: "Does it use live retailer APIs today?",
        answer:
          "The MVP ships with a demo adapter and a clean live-adapter boundary so the app is usable now without brittle scraping or paid API dependencies.",
      },
      {
        question: "Can this be reused for the other scanners?",
        answer:
          "Yes. Product copy, metadata, support email, pricing, default filters, score labels, and export prefix all live in config so future scanners can swap branding without rewriting shared infrastructure.",
      },
      {
        question: "Is billing or auth included?",
        answer:
          "No heavy auth or real billing is included yet. The product keeps those concerns lightweight and uses a polished upgrade placeholder for the MVP.",
      },
    ],
  },
};
