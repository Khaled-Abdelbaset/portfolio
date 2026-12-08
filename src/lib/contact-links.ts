import { siteMeta } from "@/content/portfolio";

/** `wa.me` expects the number as digits only. */
export function getWhatsAppUrl(): string {
  const digits = siteMeta.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(siteMeta.whatsappMessage)}`;
}
