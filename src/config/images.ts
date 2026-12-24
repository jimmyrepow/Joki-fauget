import type { ServiceSlug } from "@/types/content";

export const brandImages = {
  logo: "/images/logo-jf.webp",
  hero: "/images/hero-workspace.webp",
} as const;

export const serviceIconImages: Record<ServiceSlug, string> = {
  akademik: "/images/icon-akademik.webp",
  web: "/images/icon-website.webp",
  data: "/images/icon-data.webp",
  desain: "/images/icon-desain.webp",
  multimedia: "/images/icon-multimedia.webp",
};
