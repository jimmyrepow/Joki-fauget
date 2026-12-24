import type { Metadata } from "next";
import { site } from "@/config/site";

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: `${site.name} — ${site.subtitle}`, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.subtitle}`,
    description: site.description,
    images: ["/og-image.png"],
    type: "website",
  },
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
};
