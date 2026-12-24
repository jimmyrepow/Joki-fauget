import Link from "next/link";
import { services } from "@/data/site";

export function ServiceCards({ compact = false, limit }: { compact?: boolean; limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <article key={s.slug} className={`card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:shadow-soft ${!compact && s.wide ? "sm:col-span-2 lg:col-span-2" : ""}`}>
          <div className="flex items-start justify-between gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F27A35]/12 text-[#d9651f]">
              <Icon name={s.slug} />
            </span>
            <span className="font-display text-sm font-bold text-[#c9bca5]">{s.num}</span>
          </div>
          <h3 className="mt-5 font-display text-[22px] font-bold leading-tight text-brand-navy">{s.title}</h3>
          <p className="mt-2 text-[15px] leading-7 text-[#556277]">{compact ? s.short : s.desc}</p>
          <ul className="mt-4 flex-1 space-y-2.5">
            {(compact ? s.items.slice(0, 3) : s.items).map((it) => (
              <li key={it} className="flex items-start gap-2.5 text-[14px] text-[#425168]">
                <svg className="mt-0.5 h-4 w-4 flex-none text-[#F27A35]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M20 6 9 17l-5-5"/></svg>
                <span>{it}</span>
              </li>
            ))}
          </ul>
          <Link href={`/?service=${encodeURIComponent(s.value)}#konsultasi`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#c45516] hover:gap-3 transition-all">
            {s.cta} <span aria-hidden>→</span>
          </Link>
        </article>
      ))}
    </div>
  );
}

function Icon({ name }: { name: string }) {
  const common = { width:22, height:22, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:1.8, strokeLinecap:"round" as const, strokeLinejoin:"round" as const };
  if (name === "akademik") return <svg {...common}><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/></svg>;
  if (name === "web") return <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 8.5h18M8.5 12l-1.8 2 1.8 2M15.5 12l1.8 2-1.8 2"/></svg>;
  if (name === "data") return <svg {...common}><path d="M4 20V9M9.3 20V5M14.7 20v-8M20 20V3M2.5 20h19"/></svg>;
  if (name === "desain") return <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18M7.5 13.5h5M7.5 16.5h9"/></svg>;
  return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9.2l5 2.8-5 2.8z"/></svg>;
}
