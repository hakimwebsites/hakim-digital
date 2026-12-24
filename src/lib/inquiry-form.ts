import { CONTACT_METHODS } from "../config/form-options";

export type InquiryValues = {
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  country: string;
  service: string;
  budget: string;
  description: string;
  contactMethod: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryValues, string>>;

export const EMPTY_INQUIRY: InquiryValues = {
  fullName: "",
  businessName: "",
  email: "",
  whatsapp: "",
  country: "",
  service: "",
  budget: "",
  description: "",
  contactMethod: CONTACT_METHODS[0],
};

/** Also the order in which the first invalid field receives focus. */
export const FIELD_ORDER: (keyof InquiryValues)[] = [
  "fullName",
  "businessName",
  "email",
  "whatsapp",
  "country",
  "service",
  "budget",
  "contactMethod",
  "description",
];

const EMAIL = /^[^\s@,;]+@([^\s@.,;]+\.)+[^\s@.,;]{2,}$/;
const PHONE = /^\+?\d{8,15}$/;

export const isValidEmail = (value: string) => EMAIL.test(value.trim());
export const needsPhone = (method: string) => method !== "Email";

export function validateInquiry(v: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {};
  const phone = v.whatsapp.replace(/[\s().-]/g, "");

  if (v.fullName.trim().length < 2) errors.fullName = "Enter your full name.";

  if (!v.email.trim()) errors.email = "Enter your email address.";
  else if (!isValidEmail(v.email))
    errors.email = "Check the email address. It should look like name@company.com.";

  if (!phone && needsPhone(v.contactMethod))
    errors.whatsapp = `Add a number so we can reach you by ${v.contactMethod === "WhatsApp" ? "WhatsApp" : "phone"}.`;
  else if (phone && !PHONE.test(phone))
    errors.whatsapp = "Use the full number with country code, for example +971 or +256 first.";

  if (!v.country) errors.country = "Choose your country.";
  if (!v.service) errors.service = "Choose the service you need.";
  if (!v.budget) errors.budget = "Choose a budget range. “Not sure yet” is fine.";
  if (v.description.trim().length < 10)
    errors.description = "Tell us a little about the project, at least a sentence.";

  return errors;
}

/** Plain-text version of the inquiry, used for the WhatsApp fallback. */
export function inquiryAsMessage(v: InquiryValues, packageName: string | null): string {
  const lines = ["Hello Hakim Digital, I would like to discuss a project.", ""];
  lines.push(`Name: ${v.fullName.trim()}`);
  if (v.businessName.trim()) lines.push(`Business: ${v.businessName.trim()}`);
  lines.push(`Email: ${v.email.trim()}`);
  lines.push(`Country: ${v.country}`);
  lines.push(`Service: ${v.service}${packageName ? ` (${packageName})` : ""}`);
  lines.push(`Budget: ${v.budget}`, "", v.description.trim());
  return lines.join("\n");
}
