import type { ServiceOption } from "./form-options";

/**
 * ============================================================================
 *  PORTFOLIO: demonstration projects
 * ============================================================================
 *
 *  demoUrl      Paste a full link ("https://...") and a "View Demo" button
 *               appears on that project. Leave it empty and there is no button.
 *
 *  screenshot   To use your own screenshot:
 *                 1. Put the image in the folder  public/projects/
 *                 2. Write its name here, e.g.  "projects/my-workflow.webp"
 *               Empty means the built-in illustration is shown instead.
 */
export type Project = {
  id: "lead-management" | "follow-up" | "real-estate-website";
  title: string;
  category: string;
  description: string;
  technologies: string[];
  demoUrl: string;
  screenshot: string;
  screenshotAlt: string;
  service: ServiceOption;
};

export const PROJECTS: Project[] = [
  {
    id: "lead-management",
    title: "Real Estate Lead Management Automation",
    category: "Workflow automation",
    description:
      "An n8n-powered workflow that captures incoming property inquiries, processes lead information, uses AI-assisted qualification, stores records in Google Sheets and routes notifications according to lead priority.",
    technologies: ["n8n", "Webhooks", "AI language model", "Google Sheets", "Email"],
    demoUrl: "",
    screenshot: "",
    screenshotAlt: "Lead management workflow in the n8n editor",
    service: "Real Estate Automation",
  },
  {
    id: "follow-up",
    title: "Automated Lead Follow-up System",
    category: "Scheduled automation",
    description:
      "A scheduled automation that identifies pending leads, sends follow-up reminders and helps businesses maintain consistent communication.",
    technologies: ["n8n", "Schedule trigger", "Google Sheets", "Email"],
    demoUrl: "",
    screenshot: "",
    screenshotAlt: "Follow-up schedule for pending leads",
    service: "Real Estate Automation",
  },
  {
    id: "real-estate-website",
    title: "Real Estate Website & Lead Capture",
    category: "Website",
    description:
      "A modern real estate website with property listings, inquiry forms and automated lead routing.",
    technologies: ["React", "Tailwind CSS", "n8n webhook"],
    demoUrl: "",
    screenshot: "projects/real-estate-website.webp",
    screenshotAlt:
      "Placeholder design of a real estate website with a dusk-lit house, a property search bar and listing cards",
    service: "Real Estate Automation",
  },
];
