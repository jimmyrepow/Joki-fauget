import { links } from "@/config/links";
import { site } from "@/config/site";

export type NavLink = { href: string; label: string; matchPath?: string; active?: boolean };

export const navLinks: NavLink[] = [
  { href: links.home, label: "Beranda", matchPath: "/" },
  { href: links.services, label: "Layanan", matchPath: "/layanan" },
  { href: links.portfolio, label: "Portfolio", matchPath: "/portfolio" },
  { href: links.faq, label: "FAQ", active: false },
];

export const footerExploreLinks: NavLink[] = [
  { href: links.home, label: "Beranda" },
  { href: links.services, label: "Layanan" },
  { href: links.portfolio, label: "Portfolio" },
  { href: links.process, label: "Cara Pemesanan" },
  { href: links.faq, label: "FAQ Lengkap" },
];

export const footerContactLinks: NavLink[] = [
  { href: links.instagram, label: site.instagramHandle },
  { href: links.consultation, label: "Form konsultasi" },
  { href: links.faq, label: "Pertanyaan umum" },
];
