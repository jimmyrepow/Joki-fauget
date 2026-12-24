import { HeroFloatingBadge, HeroProgressCard } from "@/components/hero/HeroFloatingBadge";

export function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="card overflow-hidden shadow-lift ring-1 ring-black/[0.03]">
        <div className="flex items-center gap-2 border-b border-[#e6dcc8] bg-[#fbf6ea] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f27a6a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#f2c86a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#7bcf8a]" />
          <span className="ml-3 rounded-md bg-white px-3 py-1 text-[11px] text-[#7a8698]">
            jokifauget.id/project
          </span>
        </div>
        <div className="bg-white p-6">
          <div className="flex items-center justify-between">
            <div className="h-3 w-20 rounded bg-[#142746]/15" />
            <div className="flex gap-2">
              <span className="h-2 w-10 rounded bg-[#e9e1d1]" />
              <span className="h-2 w-10 rounded bg-[#e9e1d1]" />
              <span className="h-5 w-16 rounded-full bg-[#F27A35]/20" />
            </div>
          </div>
          <div className="mt-8 h-7 w-3/4 rounded bg-[#142746]/12" />
          <div className="mt-3 h-3 w-full rounded bg-[#e9e1d1]" />
          <div className="mt-2 h-3 w-2/3 rounded bg-[#e9e1d1]" />
          <div className="mt-5 flex gap-3">
            <span className="h-9 w-28 rounded-full bg-[#F27A35]" />
            <span className="h-9 w-24 rounded-full border border-[#d9cebb]" />
          </div>
          <div className="mt-6">
            <HeroProgressCard />
          </div>
        </div>
      </div>
      <HeroFloatingBadge label="Dokumen" title="Formatting rapi" position="left" />
      <HeroFloatingBadge label="Multimedia" title="Editing video" position="right" />
    </div>
  );
}
