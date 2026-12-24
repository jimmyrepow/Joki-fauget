import Link from "next/link";

const highlights = [
  { k: "5+", v: "Kategori layanan" },
  { k: "Online", v: "Proses fleksibel" },
  { k: "Rapi", v: "Hasil siap pakai" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#e6dcc8] bg-[linear-gradient(180deg,#FFF5DF_0%,#F6E9CF_100%)]">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFC83D]/25 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-[#F27A35]/10 blur-3xl" />
      <div className="container-shell grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="section-label">Layanan Kreatif &amp; Akademik</p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-brand-navy sm:text-5xl lg:text-[58px]">
            Tugas beres,<br /><span className="text-[#d9651f] italic">project tuntas.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-8 text-[#425168]">
            Satu tempat untuk bantuan akademik, website, olah data, dokumen, desain, dan multimedia.
            Jelaskan kebutuhan Anda, kami bantu susun langkahnya dengan jelas.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#konsultasi" className="btn-primary">Konsultasi Sekarang <span aria-hidden>→</span></Link>
            <Link href="/layanan" className="btn-outline">Lihat Layanan</Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#5f6b7a]">
            <p className="flex items-center gap-2"><span className="inline-block h-2 w-2 rounded-full bg-[#4aa86a]" /> Bisa konsultasi dulu sebelum memesan.</p>
            <p className="flex items-center gap-2"><span className="inline-block h-2 w-2 rounded-full bg-[#F27A35]" /> Respon via WA / Instagram.</p>
          </div>
          <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-[#dccfb5] pt-6">
            {highlights.map((h) => (
              <div key={h.v}>
                <p className="font-display text-2xl font-bold text-brand-navy">{h.k}</p>
                <p className="mt-1 text-[12px] leading-5 text-[#6a7687]">{h.v}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="card overflow-hidden shadow-lift ring-1 ring-black/[0.03]">
            <div className="flex items-center gap-2 border-b border-[#e6dcc8] bg-[#fbf6ea] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f27a6a]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f2c86a]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#7bcf8a]" />
              <span className="ml-3 rounded-md bg-white px-3 py-1 text-[11px] text-[#7a8698]">jokifauget.id/project</span>
            </div>
            <div className="bg-white p-6">
              <div className="flex items-center justify-between">
                <div className="h-3 w-20 rounded bg-[#142746]/15" />
                <div className="flex gap-2"><span className="h-2 w-10 rounded bg-[#e9e1d1]" /><span className="h-2 w-10 rounded bg-[#e9e1d1]" /><span className="h-5 w-16 rounded-full bg-[#F27A35]/20" /></div>
              </div>
              <div className="mt-8 h-7 w-3/4 rounded bg-[#142746]/12" />
              <div className="mt-3 h-3 w-full rounded bg-[#e9e1d1]" />
              <div className="mt-2 h-3 w-2/3 rounded bg-[#e9e1d1]" />
              <div className="mt-5 flex gap-3"><span className="h-9 w-28 rounded-full bg-[#F27A35]" /><span className="h-9 w-24 rounded-full border border-[#d9cebb]" /></div>
              <div className="mt-6 rounded-xl border border-[#eadfca] bg-[#fffaf0] p-4">
                <div className="flex items-center justify-between text-[12px] font-semibold text-brand-navy">
                  <span>Progres project</span><span className="rounded-full bg-[#eaf7ec] px-2 py-0.5 text-[10px] text-[#2a7a45]">LIVE</span>
                </div>
                <div className="mt-3 space-y-2 text-[13px]">
                  <div className="flex justify-between"><span className="text-[#6a7687]">Selesai</span><span className="font-semibold text-[#2a7a45]">100%</span></div>
                  <div className="flex justify-between"><span className="text-[#6a7687]">Revisi</span><span className="font-semibold">2 putaran</span></div>
                </div>
                <div className="mt-4 flex items-end gap-2 h-16">
                  {[35,55,40,75,60,90].map((h,i)=>(<span key={i} className="w-full rounded-t bg-[#F27A35]/70" style={{height:`${h}%`}} />))}
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -left-4 top-10 hidden rounded-xl border border-[#e6dcc8] bg-white px-4 py-3 shadow-soft sm:block">
            <p className="text-[10px] font-bold tracking-wider text-[#8a6a2a] uppercase">Dokumen</p>
            <p className="mt-1 text-sm font-semibold text-brand-navy">Formatting rapi</p>
          </div>
          <div className="absolute -right-2 bottom-10 hidden rounded-xl border border-[#e6dcc8] bg-white px-4 py-3 shadow-soft sm:block">
            <p className="text-[10px] font-bold tracking-wider text-[#8a6a2a] uppercase">Multimedia</p>
            <p className="mt-1 text-sm font-semibold text-brand-navy">Editing video</p>
          </div>
        </div>
      </div>
    </section>
  );
}
