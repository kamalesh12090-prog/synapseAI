// ============================================================
// FEATURE 1 — Multi-dimensional Pricing Configuration Matrix
// No hardcoded UI values. All prices computed from this object.
// ============================================================

export const PRICING_MATRIX = {
  // Base monthly rates in USD cents (avoid float issues)
  tiers: {
    starter: {
      name: "Starter",
      baseUSD: 49,
      description: "For individuals and small teams getting started with AI automation.",
      cta: "Start Free Trial",
      highlight: false,
      features: [
        "5 AI Pipeline workflows",
        "10GB data throughput / mo",
        "3 integrations",
        "Community support",
        "Basic analytics dashboard",
        "REST API access",
      ],
    },
    pro: {
      name: "Pro",
      baseUSD: 149,
      description: "For growing teams that need power, speed, and priority support.",
      cta: "Start Pro Trial",
      highlight: true,
      badge: "Most Popular",
      features: [
        "Unlimited AI workflows",
        "500GB data throughput / mo",
        "50+ integrations",
        "Priority support (4h SLA)",
        "Advanced analytics & alerts",
        "Webhook & event triggers",
        "Custom model fine-tuning",
        "Team collaboration (10 seats)",
      ],
    },
    enterprise: {
      name: "Enterprise",
      baseUSD: 399,
      description: "For large orgs that demand compliance, scale, and white-glove service.",
      cta: "Contact Sales",
      highlight: false,
      features: [
        "Everything in Pro",
        "Unlimited data throughput",
        "Custom integrations (SLA)",
        "Dedicated success manager",
        "SOC 2 / GDPR compliance",
        "On-prem & private cloud",
        "SLA 99.99% uptime",
        "Unlimited seats",
      ],
    },
  },

  // Regional tariff multipliers (applied on top of base USD)
  currencyConfig: {
    USD: {
      symbol: "$",
      label: "USD",
      multiplier: 1.0,
      locale: "en-US",
    },
    INR: {
      symbol: "₹",
      label: "INR",
      multiplier: 83.5,   // 1 USD ≈ ₹83.5 + regional tariff
      locale: "en-IN",
    },
    EUR: {
      symbol: "€",
      label: "EUR",
      multiplier: 0.92,   // 1 USD ≈ €0.92 + EU tariff
      locale: "de-DE",
    },
  },

  // Annual discount multiplier
  annualDiscount: 0.80, // 20% off
};

// ---- Pure computation function (no UI side-effects) ----
export function computePrice(tierKey, currency, billing) {
  const tier = PRICING_MATRIX.tiers[tierKey];
  const curr = PRICING_MATRIX.currencyConfig[currency];

  if (!tier || !curr) return "—";

  const baseUSD = tier.baseUSD;
  const regional = baseUSD * curr.multiplier;
  const final = billing === "annual"
    ? regional * PRICING_MATRIX.annualDiscount
    : regional;

  // Format based on currency
  if (currency === "INR") {
    // INR: round to nearest 10, no decimals
    const rounded = Math.round(final / 10) * 10;
    return `${curr.symbol}${rounded.toLocaleString("en-IN")}`;
  }

  if (currency === "EUR") {
    return `${curr.symbol}${final.toFixed(0)}`;
  }

  // USD
  return `${curr.symbol}${final.toFixed(0)}`;
}
