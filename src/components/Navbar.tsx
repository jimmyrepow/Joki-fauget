"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/data/site";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/layanan", label: "Layanan" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/layanan#faq", label: "FAQ" },
];

export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-[#d9cebb]/70 bg-[#FFF5DF]/90 backdrop-blur-md">
      <nav className="container-shell flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex flex-col leading-none" aria-label="Joki Fauget Beranda">
          <span className="font-display text-[22px] font-bold tracking-tight text-brand-navy">
            Joki Fauget<span className="text-[#F27A35]">.</span>
          </span>
          <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#6a7687] uppercase">{site.tagline}</span>
        </Link>

        <button className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d9cebb] text-brand-navy lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open?"M6 6l12 12M18 6 6 18":"M4 7h16M4 12h16M4 17h16"}/></svg>
        </button>

        <div className={`${open ? "flex" : "hidden"} absolute left-0 top-[72px] w-full flex-col gap-1 border-b border-[#d9cebb] bg-[#FFF5DF] p-5 shadow-lg lg:static lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}>
          {links.map((l) => {
            const active = l.href === "/" ? path === "/" : path.startsWith(l.href.split("#")[0]) && l.href !== "/layanan#faq";
            const isFaq = l.href === "/layanan#faq";
            return (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2 text-[15px] font-medium transition hover:text-[#F27A35] ${active && !isFaq ? "text-[#F27A35]" : "text-brand-navy"}`}>
                {l.label}
              </Link>
            );
          })}
          <Link href="/#konsultasi" onClick={() => setOpen(false)} className="btn-primary mt-2 lg:ml-3 lg:mt-0 !py-2.5 !px-5">
            Pesan Sekarang
          </Link>
        </div>
      </nav>
    </header>
  );
}
