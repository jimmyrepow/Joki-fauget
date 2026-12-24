import { heroChartBars } from "@/data/home";

export function HeroFloatingBadge({
  label,
  title,
  position,
}: {
  label: string;
  title: string;
  position: "left" | "right";
}) {
  return (
    <div
      className={`absolute hidden rounded-xl border border-[#e6dcc8] bg-white px-4 py-3 shadow-soft sm:block ${
        position === "left" ? "-left-4 top-10" : "-right-2 bottom-10"
      }`}
    >
      <p className="text-[10px] font-bold tracking-wider text-[#8a6a2a] uppercase">{label}</p>
      <p className="mt-1 text-sm font-semibold text-brand-navy">{title}</p>
    </div>
  );
}

export function HeroProgressCard() {
  return (
    <div className="rounded-xl border border-[#eadfca] bg-[#fffaf0] p-4">
      <div className="flex items-center justify-between text-[12px] font-semibold text-brand-navy">
        <span>Progres project</span>
        <span className="rounded-full bg-[#eaf7ec] px-2 py-0.5 text-[10px] text-[#2a7a45]">LIVE</span>
      </div>
      <div className="mt-3 space-y-2 text-[13px]">
        <div className="flex justify-between">
          <span className="text-[#6a7687]">Selesai</span>
          <span className="font-semibold text-[#2a7a45]">100%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#6a7687]">Revisi</span>
          <span className="font-semibold">2 putaran</span>
        </div>
      </div>
      <div className="mt-4 flex h-16 items-end gap-2">
        {heroChartBars.map((height, index) => (
          <span
            key={index}
            className="w-full rounded-t bg-[#F27A35]/70"
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </div>
  );
}
