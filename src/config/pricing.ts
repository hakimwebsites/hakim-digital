import type { ServiceOption } from "./form-options";

/**
 * ============================================================================
 *  PRICING: change a price here and it updates everywhere on the website
 * ============================================================================
 *
 *  startingPrice   a plain number (250), or null for "Custom Quote"
 *  featured        true gives the package the highlighted blue card
 *  service         which option is preselected in the inquiry form
 */

/** Display currency. For dirhams use { code: "AED", locale: "en-AE" }. */
export const CURRENCY = { code: "USD", locale: "en-US" };

export const PRICING_NOTE =
  "All prices are starting estimates, not fixed quotes. Final pricing depends on your project's scope and requirements.";

export type PricingPackage = {
  name: string;
  startingPrice: number | null;
  summary: string;
  features: string[];
  featured?: boolean;
  service: ServiceOption;
};

export type PricingGroup = {
  id: string;
  label: string;
  packages: PricingPackage[];
};

export const PRICING_GROUPS: PricingGroup[] = [
  {
    id: "websites",
    label: "Websites",
    packages: [
      {
        name: "Starter Website",
        startingPrice: 250,
        summary: "A clean, credible first presence online.",
        service: "Website Design",
        features: [
          "Up to 5 pages",
          "Mobile-responsive design",
          "Contact form",
          "WhatsApp integration",
          "Basic SEO setup",
          "Website deployment",
        ],
      },
      {
        name: "Business Website",
        startingPrice: 450,
        summary: "Custom design for a business that wants inquiries.",
        service: "Website Design",
        featured: true,
        features: [
          "Up to 10 pages",
          "Premium custom design",
          "Contact and inquiry forms",
          "WhatsApp integration",
          "Basic SEO",
          "Website deployment",
          "Basic analytics setup",
        ],
      },
      {
        name: "Premium Website",
        startingPrice: 750,
        summary: "A website wired into the way you work.",
        service: "Website Design",
        features: [
          "Custom website design",
          "Advanced functionality",
          "Database integration where required",
          "Lead capture systems",
          "Automation integration",
          "Advanced forms",
          "Website deployment",
        ],
      },
    ],
  },
  {
    id: "automation",
    label: "AI automation",
    packages: [
      {
        name: "Starter Automation",
        startingPrice: 200,
        summary: "One repetitive task, taken off your plate.",
        service: "AI Automation",
        features: [
          "One workflow",
          "Basic application integration",
          "Automated notifications",
          "Testing and documentation",
        ],
      },
      {
        name: "Business Automation",
        startingPrice: 450,
        summary: "Leads captured, qualified and followed up.",
        service: "AI Automation",
        featured: true,
        features: [
          "Multiple workflow steps",
          "Lead management",
          "Automated follow-ups",
          "AI integration where appropriate",
          "Error handling",
          "Testing and documentation",
        ],
      },
      {
        name: "Custom AI Automation",
        startingPrice: null,
        summary: "Several systems working together as one.",
        service: "AI Automation",
        features: [
          "Complex workflows",
          "Multiple integrations",
          "Custom AI systems",
          "CRM integrations",
          "Advanced automation",
        ],
      },
    ],
  },
];

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat(CURRENCY.locale, {
    style: "currency",
    currency: CURRENCY.code,
    maximumFractionDigits: 0,
  }).format(amount);
}
