"use client";
import Image from "next/image";
import { useState } from "react";
import { portfolio, categories } from "@/data/site";

export function PortfolioGrid({ limit, showFilter = false }: { limit?: number; showFilter?: boolean }) {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<typeof portfolio[number] | null>(null);
  const filtered = (filter === "all" ? portfolio : portfolio.filter(p => p.category === filter));
  const list = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {showFilter && (
        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {categories.map(c => (
            <button key={c.key} onClick={() => setFilter(c.key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter===c.key ? "bg-brand-navy text-[#FFF5DF]" : "border border-[#d9cebb] bg-white/70 text-brand-navy hover:border-brand-navy"}`}>
              {c.label}
            </button>
          ))}
        </div>
      )}
      <p className="mb-4 text-center text-sm text-[#6a7687]">Menampilkan {list.length} contoh project.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <article key={p.slug} className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-soft">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#efe6d4]">
              <Image src={p.image} alt={p.alt} fill className="object-cover transition duration-500 group-hover:scale-[1.02]" sizes="(max-width:768px) 100vw, 33vw" />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold tracking-wider text-brand-navy uppercase">Demo Project</span>
            </div>
            <div className="p-5">
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#c45516] uppercase">{p.categoryLabel}</p>
              <h3 className="mt-2 font-display text-xl font-bold text-brand-navy">{p.title}</h3>
              <p className="mt-2 text-[14px] leading-7 text-[#556277]">{p.desc}</p>
              {showFilter ? (
                <button onClick={() => setActive(p)} className="mt-4 text-sm font-bold text-[#c45516] hover:underline">Lihat Detail →</button>
              ) : (
                <a href="/portfolio" className="mt-4 inline-block text-sm font-bold text-[#c45516] hover:underline">Lihat Portfolio →</a>
              )}
            </div>
          </article>
        ))}
      </div>

      {active && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0d1b32]/55 p-4" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <div className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl bg-[#FFF9EE] p-6 shadow-lift" onClick={(e)=>e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.14em] text-[#c45516] uppercase">{active.categoryLabel}</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-brand-navy">{active.title}</h2>
              </div>
              <button onClick={() => setActive(null)} className="rounded-lg border border-[#d9cebb] px-3 py-1.5 text-sm text-brand-navy hover:bg-white">Tutup</button>
            </div>
            <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-xl bg-[#efe6d4]">
              <Image src={active.image} alt={active.alt} fill className="object-cover" />
            </div>
            <p className="mt-4 text-[15px] leading-7 text-[#556277]">{active.desc}</p>
            <ul className="mt-4 space-y-2">
              {active.points.map(pt => (
                <li key={pt} className="flex items-start gap-2 text-[14px] text-[#425168]">
                  <svg className="mt-0.5 h-4 w-4 flex-none text-[#F27A35]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M20 6 9 17l-5-5"/></svg>{pt}
                </li>
              ))}
            </ul>
            <a href="/#konsultasi" className="btn-primary mt-6">Buat yang Serupa →</a>
          </div>
        </div>
      )}
    </div>
  );
}
