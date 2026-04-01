import { enrichBaseCatalogItem, type BaseCatalogItem } from "@/lib/enrichment/resale-estimator";
import { scoreOpportunityRecord } from "@/lib/scoring/engine";
import type { OpportunityRecord } from "@/types/opportunity";

const retailerProfiles = [
  {
    retailerName: "Walmart",
    sourceName: "In-store clearance",
    priceMultiplier: 0.96,
    domain: "walmart.com",
  },
  {
    retailerName: "Target",
    sourceName: "Endcap markdown",
    priceMultiplier: 1.02,
    domain: "target.com",
  },
  {
    retailerName: "Walgreens",
    sourceName: "Promo shelf",
    priceMultiplier: 0.92,
    domain: "walgreens.com",
  },
  {
    retailerName: "CVS",
    sourceName: "ExtraCare stack",
    priceMultiplier: 0.94,
    domain: "cvs.com",
  },
  {
    retailerName: "Home Depot",
    sourceName: "Aisle closeout",
    priceMultiplier: 1.08,
    domain: "homedepot.com",
  },
] as const;

const categoryDescriptors = [
  {
    category: "Toys",
    momentum: 82,
    items: [
      {
        brand: "BrightForge",
        title: "STEM Builder Set",
        demand: "fast",
        competition: "medium",
        stockSignal: "scarce",
        basePrice: 18.5,
        resaleMultiplier: 1.82,
      },
      {
        brand: "MiniQuest",
        title: "Collectible Surprise Capsule",
        demand: "fast",
        competition: "high",
        stockSignal: "steady",
        basePrice: 9.5,
        resaleMultiplier: 1.95,
      },
    ],
  },
  {
    category: "Beauty",
    momentum: 74,
    items: [
      {
        brand: "LumaLab",
        title: "Vitamin C Repair Serum",
        demand: "steady",
        competition: "medium",
        stockSignal: "steady",
        basePrice: 14.8,
        resaleMultiplier: 1.72,
      },
      {
        brand: "GlowTheory",
        title: "Hydration Mask Bundle",
        demand: "steady",
        competition: "low",
        stockSignal: "scarce",
        basePrice: 11.4,
        resaleMultiplier: 1.88,
      },
    ],
  },
  {
    category: "Household",
    momentum: 66,
    items: [
      {
        brand: "CleanCurrent",
        title: "Cordless Spin Scrubber Kit",
        demand: "steady",
        competition: "medium",
        stockSignal: "deep",
        basePrice: 21.6,
        resaleMultiplier: 1.58,
      },
      {
        brand: "OdorGuard",
        title: "Laundry Booster Pack",
        demand: "steady",
        competition: "low",
        stockSignal: "steady",
        basePrice: 12.9,
        resaleMultiplier: 1.71,
      },
    ],
  },
  {
    category: "Health",
    momentum: 78,
    items: [
      {
        brand: "Recovera",
        title: "Compression Recovery Wrap",
        demand: "fast",
        competition: "medium",
        stockSignal: "scarce",
        basePrice: 24.2,
        resaleMultiplier: 1.64,
      },
      {
        brand: "HydraRush",
        title: "Electrolyte Travel Pack",
        demand: "steady",
        competition: "low",
        stockSignal: "steady",
        basePrice: 13.7,
        resaleMultiplier: 1.84,
      },
    ],
  },
  {
    category: "Seasonal",
    momentum: 71,
    items: [
      {
        brand: "FestBright",
        title: "LED Patio Party String Kit",
        demand: "fast",
        competition: "medium",
        stockSignal: "steady",
        basePrice: 19.4,
        resaleMultiplier: 1.77,
      },
      {
        brand: "StoreNest",
        title: "Holiday Storage Organizer",
        demand: "steady",
        competition: "low",
        stockSignal: "deep",
        basePrice: 16.2,
        resaleMultiplier: 1.56,
      },
    ],
  },
  {
    category: "Tools",
    momentum: 76,
    items: [
      {
        brand: "GripLine",
        title: "Magnetic Bit Driver Set",
        demand: "steady",
        competition: "medium",
        stockSignal: "steady",
        basePrice: 17.6,
        resaleMultiplier: 1.69,
      },
      {
        brand: "MeasureMotive",
        title: "Compact Laser Measure",
        demand: "fast",
        competition: "low",
        stockSignal: "scarce",
        basePrice: 28.5,
        resaleMultiplier: 1.61,
      },
    ],
  },
  {
    category: "Clearance",
    momentum: 80,
    items: [
      {
        brand: "NookTheory",
        title: "Premium Throw Blanket",
        demand: "steady",
        competition: "low",
        stockSignal: "scarce",
        basePrice: 10.8,
        resaleMultiplier: 2.06,
      },
      {
        brand: "GridHouse",
        title: "Smart Plug 4-Pack",
        demand: "fast",
        competition: "medium",
        stockSignal: "steady",
        basePrice: 15.9,
        resaleMultiplier: 1.89,
      },
    ],
  },
  {
    category: "Baby",
    momentum: 70,
    items: [
      {
        brand: "TinyRoot",
        title: "Silicone Feeding Starter Kit",
        demand: "steady",
        competition: "medium",
        stockSignal: "steady",
        basePrice: 14.1,
        resaleMultiplier: 1.63,
      },
      {
        brand: "WarmNest",
        title: "Portable Bottle Warmer",
        demand: "fast",
        competition: "low",
        stockSignal: "scarce",
        basePrice: 22.7,
        resaleMultiplier: 1.72,
      },
    ],
  },
  {
    category: "Electronics Accessories",
    momentum: 83,
    items: [
      {
        brand: "VoltArc",
        title: "USB-C GaN Charger",
        demand: "fast",
        competition: "high",
        stockSignal: "steady",
        basePrice: 26.5,
        resaleMultiplier: 1.54,
      },
      {
        brand: "PingTag",
        title: "Bluetooth Tracker Card",
        demand: "fast",
        competition: "medium",
        stockSignal: "scarce",
        basePrice: 19.9,
        resaleMultiplier: 1.76,
      },
    ],
  },
  {
    category: "Pet Supplies",
    momentum: 68,
    items: [
      {
        brand: "PawCircuit",
        title: "Water Fountain Filter Kit",
        demand: "steady",
        competition: "low",
        stockSignal: "steady",
        basePrice: 13.1,
        resaleMultiplier: 1.82,
      },
      {
        brand: "CalmTail",
        title: "Calming Chew Bundle",
        demand: "steady",
        competition: "medium",
        stockSignal: "deep",
        basePrice: 15.4,
        resaleMultiplier: 1.61,
      },
    ],
  },
] as const;

function buildCatalogSeed(): BaseCatalogItem[] {
  return retailerProfiles.flatMap((retailer, retailerIndex) =>
    categoryDescriptors.flatMap((categoryEntry, categoryIndex) =>
      categoryEntry.items.map((item, itemIndex) => {
        const currentPrice = Number(
          (
            item.basePrice *
            retailer.priceMultiplier *
            (1 + retailerIndex * 0.015 + categoryIndex * 0.01 + itemIndex * 0.03)
          ).toFixed(2),
        );
        const slug = `${retailer.retailerName}-${categoryEntry.category}-${item.brand}-${item.title}`
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-");

        return {
          id: slug,
          productTitle: `${item.brand} ${item.title}`,
          brand: item.brand,
          category: categoryEntry.category,
          retailerName: retailer.retailerName,
          sourceName: retailer.sourceName,
          sourceUrl: `https://${retailer.domain}/ip/${slug}`,
          imageUrl: `https://placehold.co/240x240/101826/E8EEF9?text=${encodeURIComponent(item.brand)}`,
          skuOrIdentifier: `SKU-${retailerIndex + 1}${categoryIndex + 1}${itemIndex + 1}${slug.slice(0, 4).toUpperCase()}`,
          currentPrice,
          demand: item.demand,
          competition: item.competition,
          stockSignal: item.stockSignal,
          categoryMomentum: categoryEntry.momentum,
          resaleMultiplier: item.resaleMultiplier,
        };
      }),
    ),
  );
}

export function getDemoCatalog(): OpportunityRecord[] {
  return buildCatalogSeed().map((seed) => {
    const enriched = enrichBaseCatalogItem(seed);
    return scoreOpportunityRecord({
      id: seed.id,
      productTitle: seed.productTitle,
      brand: seed.brand,
      category: seed.category,
      retailerName: seed.retailerName,
      sourceName: seed.sourceName,
      sourceUrl: seed.sourceUrl,
      imageUrl: seed.imageUrl,
      skuOrIdentifier: seed.skuOrIdentifier,
      currentPrice: seed.currentPrice,
      estimatedResalePrice: enriched.estimatedResalePrice,
      estimatedFees: enriched.estimatedFees,
      estimatedShippingCost: enriched.estimatedShippingCost,
      estimatedNetProfit: enriched.estimatedNetProfit,
      estimatedMarginPercent: enriched.estimatedMarginPercent,
      salesVelocityHint: enriched.salesVelocityHint,
      competitionLevelHint: enriched.competitionLevelHint,
      conditionAssumption: enriched.conditionAssumption,
      stockSignal: enriched.stockSignal,
      saved: false,
      hidden: false,
      tags: [],
      notes: "",
    });
  });
}
