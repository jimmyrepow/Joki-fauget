import Link from "next/link";
import { links } from "@/config/links";
import { site } from "@/config/site";

export function NavbarBrand() {
  return (
    <Link href={links.home} className="flex flex-col leading-none" aria-label={`${site.name} Beranda`}>
      <span className="font-display text-[22px] font-bold tracking-tight text-brand-navy">
        {site.name}
        <span className="text-[#F27A35]">.</span>
      </span>
      <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#6a7687] uppercase">
        {site.tagline}
      </span>
    </Link>
  );
}
