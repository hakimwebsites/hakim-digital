import type { ServiceOption } from "./form-options";

export type Service = {
  id: "automation" | "websites" | "systems";
  title: string;
  description: string;
  features: string[];
  cta: string;
  service: ServiceOption;
};

export const SERVICES: Record<Service["id"], Service> = {
  automation: {
    id: "automation",
    title: "AI & Business Automation",
    description:
      "We automate repetitive business processes using intelligent workflows and integrations.",
    features: [
      "n8n workflow development",
      "Lead capture and management",
      "Automated email notifications",
      "Scheduled follow-ups",
      "AI-powered lead qualification",
      "CRM integrations",
      "Error handling and workflow monitoring",
    ],
    cta: "Discuss an automation",
    service: "AI Automation",
  },
  websites: {
    id: "websites",
    title: "Website Design & Development",
    description:
      "We build professional, modern websites that establish credibility and convert visitors into customers.",
    features: [
      "Business websites",
      "Real estate websites",
      "Landing pages",
      "Property listing websites",
      "Contact and inquiry forms",
      "Mobile-responsive design",
      "Website deployment",
    ],
    cta: "Discuss a website",
    service: "Website Design",
  },
  systems: {
    id: "systems",
    title: "AI-Powered Business Systems",
    description:
      "We connect websites, AI tools and business applications to create efficient business systems.",
    features: [
      "AI assistants",
      "Automated customer inquiries",
      "Business process integrations",
      "Automated reporting",
      "Custom workflow solutions",
    ],
    cta: "Discuss a system",
    service: "AI Business Systems",
  },
};
