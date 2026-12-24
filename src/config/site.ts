export type SiteConfig = {
  name: string;
  tagline: string;
  subtitle: string;
  description: string;
  whatsapp: string;
  instagram: string;
  instagramHandle: string;
  siteUrl: string;
};

export const site: SiteConfig = {
  name: "Joki Fauget",
  tagline: "Tugas & Project",
  subtitle: "Tugas Beres, Project Tuntas",
  description:
    "Bantuan akademik, website, olah data, dokumen, desain, dan multimedia. Konsultasi mudah, hasil rapi.",
  whatsapp: "",
  instagram: "joki.tugas.pdg",
  instagramHandle: "@joki.tugas.pdg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};
