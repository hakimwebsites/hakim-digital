/**
 * Business details and navigation. Anything left as an empty string is simply
 * not shown on the website, so nothing here needs a made-up value.
 */
export const SITE = {
  name: "Hakim Digital",
  tagline: "We build smarter businesses.",
  description:
    "Hakim Digital is an AI automation and web development studio helping businesses improve operations, capture more leads and automate repetitive work.",

  /** Your public email address, for example "hello@yourdomain.com". */
  email: "",

  /** Where you work. Shown in the About section and the footer. */
  markets: ["Uganda", "United Arab Emirates", "International clients"],

  /** Add profiles as { label: "LinkedIn", url: "https://..." }. */
  socialLinks: [] as { label: string; url: string }[],
};

export const NAV_LINKS = [
  { id: "services", label: "Services" },
  { id: "pricing", label: "Pricing" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "about", label: "About" },
] as const;
