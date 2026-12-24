import Link from "next/link";
import { Suspense } from "react";
import { Hero } from "@/components/Hero";
import { ServiceCards } from "@/components/ServiceCards";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { FaqList } from "@/components/FaqList";
import { ContactForm } from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="bg-[#F7EBD2] py-20" id="layananRingkas">
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="section-label">Yang bisa dibantu</p>
              <h2 className="section-title mt-4">Layanan dalam satu tempat</h2>
              <p className="section-desc">Pilih kategori yang paling dekat dengan kebutuhan Anda. Detailnya bisa didiskusikan saat konsultasi.</p>
            </div>
            <Link href="/layanan" className="inline-flex items-center gap-2 text-sm font-bold text-[#c45516] hover:gap-3 transition-all">Lihat semua layanan <span aria-hidden>→</span></Link>
          </div>
          <div className="mt-10"><ServiceCards compact /></div>
        </div>
      </section>

      <section className="py-20" id="portfolioPreview">
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="section-label">Contoh hasil</p>
              <h2 className="section-title mt-4">Gambaran hasil pekerjaan</h2>
              <p className="section-desc">Beberapa contoh dari kumpulan demo project. Lihat halaman portfolio untuk filter dan detail lainnya.</p>
            </div>
            <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-bold text-[#c45516] hover:gap-3 transition-all">Lihat semua portfolio <span aria-hidden>→</span></Link>
          </div>
          <div className="mt-10"><PortfolioGrid limit={3} /></div>
          <p className="mt-6 text-center text-[13px] text-[#7a8698]">Contoh di atas adalah demo ilustrasi, bukan pekerjaan klien.</p>
        </div>
      </section>

      <section className="bg-[#F7EBD2] py-20" id="alur">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label justify-center">Cara pemesanan</p>
            <h2 className="section-title mt-4">Lima langkah, tanpa ribet</h2>
            <p className="section-desc mx-auto">Dari pertama kontak sampai file dikirim, alurnya sengaja dibuat sederhana.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              ["01","Hubungi & ceritakan","Gunakan form konsultasi, lalu sampaikan jenis pekerjaan dan kebutuhan Anda."],
              ["02","Jelaskan detailnya","Sertakan referensi, ukuran, format, dan tenggat waktu yang diinginkan."],
              ["03","Sepakati cakupan","Kami bantu tentukan cakupan pekerjaan dan estimasi waktunya bersama Anda."],
              ["04","Kerjakan & revisi","Hasil disiapkan, lalu disempurnakan mengikuti masukan yang Anda berikan."],
              ["05","File dikirim","File final diserahkan melalui kanal komunikasi yang sudah disepakati."],
            ].map(([n,t,d])=>(
              <article key={n} className="card p-6">
                <span className="font-display text-sm font-bold text-[#F27A35]">{n}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-brand-navy">{t}</h3>
                <p className="mt-2 text-[15px] leading-7 text-[#556277]">{d}</p>
              </article>
            ))}
            <article className="card flex flex-col justify-center bg-brand-navy p-6 text-[#FFF5DF]">
              <span className="font-display text-sm font-bold text-[#FFC83D]">Siap mulai?</span>
              <h3 className="mt-3 font-display text-xl font-bold">Mulai dari form</h3>
              <p className="mt-2 text-[15px] leading-7 text-[#FFF5DF]/75">Isi form di bawah, kategori bisa dipilih langsung dari kartu layanan.</p>
              <Link href="#konsultasi" className="btn-primary mt-5 self-start !bg-[#FFC83D] !text-brand-navy">Buka Form Konsultasi</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label justify-center">Kenapa Joki Fauget</p>
            <h2 className="section-title mt-4">Ringkas, jelas, bisa diikuti</h2>
          </div>
          <div className="mt-10 grid gap-6 text-center md:grid-cols-3">
            {[
              ["Berbagai layanan","Lima kategori kebutuhan yang sering muncul, dari tugas sampai project kreatif."],
              ["Sesuai kebutuhan","Cakupan dan estimasi dibicarakan dulu, jadi tidak ada janji yang mengambang."],
              ["Komunikasi mudah","Semua proses bisa dilakukan online lewat WhatsApp atau Instagram."],
            ].map(([t,d])=>(
              <article key={t} className="px-4">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F27A35]/12 text-[#d9651f]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6 9 17l-5-5"/></svg>
                </div>
                <h3 className="font-display text-xl font-bold text-brand-navy">{t}</h3>
                <p className="mt-2 text-[15px] leading-7 text-[#556277]">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7EBD2] py-20" id="faq">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="section-label">Pertanyaan umum</p>
            <h2 className="section-title mt-4">Yang paling sering ditanya</h2>
            <p className="section-desc">Lima jawaban teratas untuk membantu Anda memulai. Ada pertanyaan lain?</p>
            <Link href="/layanan#faq" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#c45516]">Lihat FAQ lengkap <span aria-hidden>→</span></Link>
          </div>
          <FaqList limit={5} />
        </div>
      </section>

      <section className="py-20" id="konsultasi">
        <div className="container-shell">
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="section-label">Mulai diskusi</p>
              <h2 className="section-title mt-4">Siap mulai project Anda?</h2>
              <p className="section-desc">Ceritakan kebutuhan Anda secara singkat. Kami bantu arahkan kategori dan langkah berikutnya. Permintaan akan tersimpan aman di database.</p>
              <div className="mt-6 space-y-3 text-[15px] text-[#425168]">
                <p className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-[#F27A35]" />Bisa konsultasi dulu, tanpa harus langsung memesan.</p>
                <p className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-[#F27A35]" />Respon lewat kontak yang Anda cantumkan.</p>
                <p className="flex gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-[#F27A35]" />Data dikirim terenkripsi melalui HTTPS.</p>
              </div>
            </div>
            <Suspense fallback={<div className="card p-8 text-[#6a7687]">Memuat form...</div>}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
