export type PricingTier = {
  name: string;
  price: string;
  description: string;
  cta: string;
  featured?: boolean;
};

export type ProductConfig = {
  productName: string;
  productSlug: string;
  productTagline: string;
  shortDescription: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  supportEmail: string;
  billingEmail: string;
  contactEmail: string;
  domainPlaceholder: string;
  defaultRetailer: string;
  defaultCategory: string;
  exportPrefix: string;
  entityLabels: {
    singular: string;
    plural: string;
  };
  scoreLabels: {
    opportunity: string;
    risk: string;
    buy: string;
    lead: string;
  };
  seo: {
    title: string;
    description: string;
  };
  pricing: PricingTier[];
  landing: {
    betaBadge: string;
    socialProof: string[];
    features: Array<{
      title: string;
      description: string;
    }>;
    useCases: Array<{
      title: string;
      description: string;
    }>;
    faq: Array<{
      question: string;
      answer: string;
    }>;
  };
};
