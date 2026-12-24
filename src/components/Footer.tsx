import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#0D1B32] text-[#FFF5DF]">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="font-display text-2xl font-bold">Joki Fauget<span className="text-[#F27A35]">.</span></div>
          <p className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-[#FFF5DF]/60 uppercase">Tugas Beres, Project Tuntas</p>
          <p className="mt-4 max-w-xs text-[15px] leading-7 text-[#FFF5DF]/75">{site.description}</p>
        </div>
        <div>
          <h3 className="text-sm font-bold tracking-wide uppercase text-[#FFF5DF]/90">Jelajahi</h3>
          <ul className="mt-4 space-y-2.5 text-[15px] text-[#FFF5DF]/75">
            <li><Link href="/" className="hover:text-[#FFC83D]">Beranda</Link></li>
            <li><Link href="/layanan" className="hover:text-[#FFC83D]">Layanan</Link></li>
            <li><Link href="/portfolio" className="hover:text-[#FFC83D]">Portfolio</Link></li>
            <li><Link href="/#alur" className="hover:text-[#FFC83D]">Cara Pemesanan</Link></li>
            <li><Link href="/layanan#faq" className="hover:text-[#FFC83D]">FAQ Lengkap</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold tracking-wide uppercase text-[#FFF5DF]/90">Kontak</h3>
          <ul className="mt-4 space-y-2.5 text-[15px] text-[#FFF5DF]/75">
            <li><a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener" className="hover:text-[#FFC83D]">{site.instagramHandle}</a></li>
            <li><Link href="/#konsultasi" className="hover:text-[#FFC83D]">Form konsultasi</Link></li>
            <li><Link href="/layanan#faq" className="hover:text-[#FFC83D]">Pertanyaan umum</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold tracking-wide uppercase text-[#FFF5DF]/90">Mulai diskusi</h3>
          <p className="mt-4 text-[15px] leading-7 text-[#FFF5DF]/75">Ceritakan kebutuhan Anda, kami bantu arahkan.</p>
          <Link href="/#konsultasi" className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#FFF5DF]/25 px-5 py-2.5 text-sm font-semibold text-[#FFF5DF] hover:bg-white/10">
            Konsultasi Sekarang <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
      <div className="border-t border-[#FFF5DF]/10">
        <div className="container-shell flex flex-col gap-2 py-5 text-[13px] text-[#FFF5DF]/55 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {site.name}. Hak cipta dilindungi.</span>
          <span>Bisa konsultasi dulu sebelum memesan.</span>
        </div>
      </div>
    </footer>
  );
}
