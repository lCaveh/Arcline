export interface PricingTier {
  name: string;
  subtitle: string;
  discount: string;
  price: string;
  originalPrice: string;
  savings: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export interface SupportPlan {
  name: string;
  price: string;
}

export const tiers: PricingTier[] = [
  {
    name: "Starter",
    subtitle: "Static website",
    discount: "20% OFF",
    price: "$1,199",
    originalPrice: "$1,499",
    savings: "Save $300",
    features: [
      "Up to 5 pages",
      "Custom website design",
      "Mobile-friendly layout",
      "Contact form",
      "Basic SEO",
    ],
    highlighted: false,
    cta: "Get started",
  },
  {
    name: "Business",
    subtitle: "Dynamic website",
    discount: "25% OFF",
    price: "$2,249",
    originalPrice: "$2,999",
    savings: "Save $750",
    features: [
      "Up to 10 pages",
      "Everything in Starter",
      "Content management system (CMS)",
      "Blog integration",
      "Quote request forms",
      "Basic SEO optimization",
    ],
    highlighted: true,
    cta: "Get started",
  },
  {
    name: "Premium",
    subtitle: "Advanced website",
    discount: "25% OFF",
    price: "$3,749+",
    originalPrice: "$4,999+",
    savings: "Save $1,250 on starting price",
    features: [
      "Up to 20 pages",
      "Everything in Business",
      "Online booking system",
      "CRM integration",
      "Advanced custom features",
    ],
    highlighted: false,
    cta: "Talk to us",
  },
];

export const supportPlans: SupportPlan[] = [
  { name: "Hosting & Maintenance", price: "$49/mo" },
  { name: "Business Support", price: "$99/mo" },
  { name: "Premium Support", price: "$199/mo" },
];
