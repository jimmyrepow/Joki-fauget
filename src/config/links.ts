import { site } from "@/config/site";

export const links = {
  home: "/",
  services: "/layanan",
  portfolio: "/portfolio",
  faq: "/layanan#faq",
  homeFaq: "/#faq",
  consultation: "/#konsultasi",
  process: "/#alur",
  instagram: `https://instagram.com/${site.instagram}`,
} as const;

export function getWhatsappLink(message: string): string | null {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function getServiceConsultationHref(serviceValue: string): string {
  return `/?service=${encodeURIComponent(serviceValue)}#konsultasi`;
}
