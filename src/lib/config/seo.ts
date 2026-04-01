import type { Metadata } from "next";

import { productConfig } from "@/lib/config/product";

export function buildProductMetadata(): Metadata {
  return {
    title: productConfig.seo.title,
    description: productConfig.seo.description,
    applicationName: productConfig.productName,
    metadataBase: new URL(`https://${productConfig.domainPlaceholder}`),
    openGraph: {
      title: productConfig.seo.title,
      description: productConfig.seo.description,
      siteName: productConfig.productName,
      type: "website",
      url: `https://${productConfig.domainPlaceholder}`,
    },
    twitter: {
      card: "summary_large_image",
      title: productConfig.seo.title,
      description: productConfig.seo.description,
    },
  };
}
