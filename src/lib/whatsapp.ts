import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "../config/integrations";

const digits = WHATSAPP_NUMBER.replace(/\D/g, "");

/** False while the placeholder is still in src/config/integrations.ts. */
export const isWhatsAppConfigured = /^[1-9]\d{7,14}$/.test(digits);

export function whatsAppLink(message: string = WHATSAPP_MESSAGE): string {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
