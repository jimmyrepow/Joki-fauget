import type { Metadata } from "next";
import { site } from "@/config/site";

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: `${site.name} — ${site.subtitle}`, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.subtitle}`,
    description: site.description,
    images: [{ url: "/og-image.webp", width: 1200, height: 630, alt: site.name }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.webp"],
  },
  icons: {
    icon: ["/favicon.webp", "/favicon.svg"],
    apple: "/apple-touch-icon.webp",
  },
};
