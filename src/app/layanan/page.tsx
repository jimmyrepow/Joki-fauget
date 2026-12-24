import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ServiceCards } from "@/components/ServiceCards";
import { FaqList } from "@/components/FaqList";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Layanan" };

export default function LayananPage() {
  return (
    <>
      <section className="border-b border-[#e6dcc8] bg-[#F7EBD2] py-16">
        <div className="container-shell flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-label">Katalog Layanan</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-brand-navy sm:text-5xl">Berbagai layanan untuk kebutuhan Anda</h1>
            <p className="section-desc">Lima kategori utama, mulai dari bantuan akademik sampai project kreatif. Buka detail lalu pilih yang paling mendekati kebutuhan Anda.</p>
          </div>
          <Link href="#konsultasi" className="btn-primary">Konsultasi Sekarang <span aria-hidden>→</span></Link>
        </div>
      </section>

      <section className="py-20" id="layananLengkap">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label justify-center">Lima kategori</p>
            <h2 className="section-title mt-4">Pilih yang paling sesuai</h2>
            <p className="section-desc mx-auto">Setiap kategori berisi contoh pekerjaan yang bisa dibantu. Klik tombol di kartu untuk langsung memilih kategori di form.</p>
          </div>
          <div className="mt-10"><ServiceCards /></div>
        </div>
      </section>

      <section className="bg-[#F7EBD2] py-20" id="unggulan">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label justify-center">Yang paling sering dibutuhkan</p>
            <h2 className="section-title mt-4">Solusi yang bisa Anda temukan</h2>
            <p className="section-desc mx-auto">Gambaran singkat hasil yang biasa dikerjakan, dari website sampai dokumen akademik.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {label:"Website Development", title:"Landing page sampai sistem informasi", desc:"Struktur rapi, responsif, dan siap dipakai — dari company profile sampai dashboard internal.", points:["Responsif","Struktur data jelas","Mudah dirawat"]},
              {label:"Data Processing", title:"Dari data mentah jadi laporan siap pakai", desc:"Input, cleaning, analisis, sampai visualisasi dan dashboard agar data mudah dibaca.", points:["Excel & spreadsheet","Analisis","Visualisasi"]},
              {label:"Academic & Creative Support", title:"Pendampingan akademik dan desain dokumen", desc:"Formatting, editing, presentasi, sampai kebutuhan visual untuk tugas maupun project.", points:["Formatting","Editing","Desain presentasi"]},
            ].map((f)=>(
              <article key={f.title} className="card p-6">
                <p className="text-[11px] font-bold tracking-[0.14em] text-[#c45516] uppercase">{f.label}</p>
                <h3 className="mt-3 font-display text-xl font-bold text-brand-navy">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-[#556277]">{f.desc}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {f.points.map(p=><li key={p} className="rounded-full bg-[#F27A35]/10 px-3 py-1 text-[12px] font-semibold text-[#a84a18]">{p}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-[13px] text-[#7a8698]">Visual di atas adalah ilustrasi, bukan hasil klien tertentu.</p>
        </div>
      </section>

      <section className="py-20" id="harga">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label justify-center">Estimasi biaya</p>
            <h2 className="section-title mt-4">Menyesuaikan kebutuhan</h2>
            <p className="section-desc mx-auto">Belum ada angka tetap agar estimasi bisa dibuat lebih tepat setelah detail pekerjaan jelas.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {n:"01",t:"Tugas & Akademik",d:"Untuk tugas, esai, makalah, dan pendampingan belajar.", pts:["Pendampingan dan editing","Formatting dan proofreading"], v:"Akademik"},
              {n:"02",t:"Website & Project",d:"Untuk landing page, company profile, sistem, dan olah data.", pts:["Struktur dan tampilan responsif","Estimasi dibicarakan di awal"], v:"Website & Programming", hi:true},
              {n:"03",t:"Dokumen & Kreatif",d:"Untuk desain presentasi, poster, CV, dan editing multimedia.", pts:["Revisi sesuai cakupan","File final siap pakai"], v:"Dokumen & Desain"},
            ].map((c)=>(
              <article key={c.n} className={`card p-6 ${c.hi ? "border-[#F27A35]/50 bg-[#fffaf2]" : ""}`}>
                <span className="font-display text-sm font-bold text-[#F27A35]">{c.n}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-brand-navy">{c.t}</h3>
                <p className="mt-2 font-display text-2xl font-bold text-brand-navy">Menyesuaikan</p>
                <p className="mt-2 text-[14px] leading-7 text-[#6a7687]">{c.d}</p>
                <ul className="mt-4 space-y-2">
                  {c.pts.map(p=><li key={p} className="flex gap-2 text-[14px] text-[#425168]"><svg className="mt-0.5 h-4 w-4 flex-none text-[#F27A35]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M20 6 9 17l-5-5"/></svg>{p}</li>)}
                </ul>
                <Link href={`/?service=${encodeURIComponent(c.v)}#konsultasi`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#c45516]">Konsultasi <span aria-hidden>→</span></Link>
              </article>
            ))}
          </div>
          <div className="mt-6 flex gap-3 rounded-xl border border-[#eadfca] bg-[#fffaf0] p-4 text-[14px] leading-7 text-[#556277]">
            <svg className="mt-1 h-5 w-5 flex-none text-[#c45516]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>
            <span>Biaya, waktu, dan cakupan revisi disepakati bersama setelah Anda menjelaskan kebutuhan. Tidak ada angka tetap yang berlaku untuk semua project.</span>
          </div>
        </div>
      </section>

      <section className="bg-[#F7EBD2] py-20" id="keunggulan">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label justify-center">Kenapa Joki Fauget</p>
            <h2 className="section-title mt-4">Alur jelas, komunikasi mudah</h2>
            <p className="section-desc mx-auto">Kami mengutamakan kesepakatan yang transparan dan hasil yang bisa langsung dipakai.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Berbagai layanan","Lima kategori kebutuhan yang sering muncul, dari tugas sampai project kreatif."],
              ["Sesuai kebutuhan","Cakupan dan estimasi dibicarakan dulu, jadi tidak ada janji yang mengambang."],
              ["Hasil rapi","Struktur, format, dan detail diperiksa sebelum file dikirim."],
              ["Bisa revisi","Masukan Anda dipakai untuk menyempurnakan hasil selama masih dalam cakupan."],
              ["Komunikasi mudah","Proses bisa dilakukan online lewat WhatsApp atau Instagram."],
              ["Tersimpan aman","Permintaan konsultasi tersimpan di database supaya tidak ada yang terlewat."],
            ].map(([t,d])=>(
              <article key={t} className="card p-6">
                <h3 className="font-display text-lg font-bold text-brand-navy">{t}</h3>
                <p className="mt-2 text-[15px] leading-7 text-[#556277]">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20" id="faq">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="section-label">FAQ Lengkap</p>
            <h2 className="section-title mt-4">Pertanyaan seputar layanan</h2>
            <p className="section-desc">Jawaban untuk pertanyaan yang paling sering muncul sebelum mulai konsultasi.</p>
            <Link href="/#faq" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#c45516]">Lihat versi ringkas <span aria-hidden>→</span></Link>
          </div>
          <FaqList />
        </div>
      </section>

      <section className="bg-[#F7EBD2] py-20" id="konsultasi">
        <div className="container-shell grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="section-label">Mulai diskusi</p>
            <h2 className="section-title mt-4">Siap mulai project Anda?</h2>
            <p className="section-desc">Ceritakan kebutuhan Anda secara singkat. Kami bantu arahkan kategori dan langkah berikutnya.</p>
          </div>
          <Suspense fallback={<div className="card p-8 text-[#6a7687]">Memuat form...</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
