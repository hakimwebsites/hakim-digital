/** The choices offered in the project inquiry form. */
export const SERVICE_OPTIONS = [
  "Website Design",
  "AI Automation",
  "Real Estate Automation",
  "AI Business Systems",
  "Other",
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const BUDGET_OPTIONS = [
  "Below $200",
  "$200–$500",
  "$500–$1,000",
  "$1,000–$3,000",
  "Above $3,000",
  "Not sure yet",
] as const;

export const CONTACT_METHODS = ["Email", "WhatsApp", "Phone call"] as const;

/** Listed first in the country dropdown. */
export const PRIORITY_COUNTRIES = ["Uganda", "United Arab Emirates"];
