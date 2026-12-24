import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = { title: "Portfolio" };

export default function PortfolioPage() {
  return (
    <>
      <section className="border-b border-[#e6dcc8] bg-[#F7EBD2] py-16">
        <div className="container-shell flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="section-label">Portfolio</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-brand-navy sm:text-5xl">Project &amp; hasil pekerjaan</h1>
            <p className="section-desc">Delapan contoh project ilustratif dari berbagai kategori. Saring sesuai kebutuhan, lalu buka detailnya.</p>
          </div>
          <Link href="#konsultasi" className="btn-primary">Buat yang Serupa <span aria-hidden>→</span></Link>
        </div>
      </section>

      <section className="py-20" id="portfolio">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label justify-center">Jelajahi contoh</p>
            <h2 className="section-title mt-4">Saring sesuai kebutuhan</h2>
            <p className="section-desc mx-auto">Pilih filter, lalu buka detailnya.</p>
          </div>
          <div className="mt-10"><PortfolioGrid showFilter /></div>
          <p className="mt-6 text-center text-[13px] text-[#7a8698]">Seluruh item adalah demo ilustrasi, bukan pekerjaan klien asli.</p>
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
