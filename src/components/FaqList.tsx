"use client";
import { useState } from "react";
import { faqs } from "@/data/site";

export function FaqList({ limit }: { limit?: number }) {
  const list = limit ? faqs.slice(0, limit) : faqs;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {list.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="card overflow-hidden">
            <button onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left" aria-expanded={isOpen}>
              <span className="text-[15px] font-semibold text-brand-navy">{f.q}</span>
              <svg className={`h-5 w-5 flex-none text-[#8a6a4a] transition-transform ${isOpen ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            {isOpen && <div className="border-t border-[#efe6d4] px-5 py-4 text-[15px] leading-7 text-[#556277]">{f.a}</div>}
          </div>
        );
      })}
    </div>
  );
}
