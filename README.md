# Joki Fauget (Next.js + Supabase + Prisma)

Website landing page + form konsultasi yang tersimpan ke database Supabase Postgres, dengan notifikasi lead baru ke Telegram Bot.

## Stack
- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- Prisma ORM
- Supabase Postgres (pooler)
- Telegram Bot API (notifikasi lead)

## Setup
1. Install dependency:
   ```bash
   npm install
   ```
2. Isi `.env` (lihat `.env.example`), termasuk kredensial Supabase.
3. Generate Prisma client & jalankan migrasi:
   ```bash
   npm run db:generate
   npm run db:migrate
   ```
4. Jalankan dev server:
   ```bash
   npm run dev
   ```

## Database / Migrasi
- `npm run db:migrate` — buat & jalankan migrasi dev (tabel `Lead`, `PortfolioItem`, `Service`, `Faq`).
- `npm run db:deploy` — jalankan migrasi di production.
- `npm run db:studio` — buka Prisma Studio.

> Catatan: password DB di connection string harus URL-encoded (`$` -> `%24`, `(` -> `%28`, `)` -> `%29`, `/` -> `%2F`).

## Form -> Database -> Telegram
Form konsultasi (`/#konsultasi`) POST ke `/api/consultation`:
1. Validasi server-side (detail kebutuhan minimal 10 karakter).
2. Simpan ke tabel `Lead` (Supabase Postgres).
3. Kirim notifikasi ke Telegram (jika bot dikonfigurasi).

## Konfigurasi Telegram
Isi di `.env`:
```env
TELEGRAM_BOT_TOKEN=123456:ABC...   # dari @BotFather
TELEGRAM_CHAT_ID=123456789          # chat/group/channel tujuan
```
Cara dapat `chat_id`: kirim pesan ke bot lalu buka `https://api.telegram.org/bot<TOKEN>/getUpdates`, atau gunakan bot @userinfobot.
Jika kosong, form tetap jalan & data tetap tersimpan ke DB (notifikasi Telegram hanya di-skip).

## Konfigurasi konten
- Identitas situs (nama, tagline, deskripsi, Instagram, WhatsApp, `NEXT_PUBLIC_SITE_URL`): `src/config/site.ts`
- Metadata halaman (title, OG, favicon): `src/config/metadata.ts`
- Navigasi & tautan: `src/config/navigation.ts`, `src/config/links.ts`
- Kategori/batas/validasi form konsultasi: `src/config/consultation.ts`
- Konten terpisah per domain: `src/data/services.ts`, `src/data/portfolio.ts`, `src/data/faqs.ts`, `src/data/home.ts`, `src/data/layanan.ts`, `src/data/consultation.ts` (re-export di `src/data/index.ts`)
- Tipe bersama: `src/types/content.ts`, `src/types/consultation.ts`
- Nomor WhatsApp (opsional, untuk tombol WA): `site.whatsapp` di `src/config/site.ts` (format `628xxxxxxxxxx`).
- Aset gambar: semua gambar memakai format WebP yang sudah dikompres dan diberi nama umum (`hero.webp`, `logo.webp`, `og-image.webp`, `icon-*.webp`). Sumber ada di `images/`, versi untuk web ada di `public/images/` (dipetakan di `src/config/images.ts`) serta `public/og-image.webp`, `public/favicon.webp`, dan `public/apple-touch-icon.webp` (fallback SVG: `public/favicon.svg`).

## Struktur modular
```text
src/
  app/                       # Routing App Router; halaman & API route tipis
  config/                    # Konfigurasi situs, tautan, navigasi, metadata, aturan form
  types/                     # Definisi tipe bersama (konten & konsultasi)
  data/                      # Data konten statis per domain
  hooks/                     # Hook client (useConsultationForm)
  lib/
    api/                     # Klien fetch API
    format/                  # Formatter pesan (WhatsApp)
    http/                    # Helper respons JSON API
    services/                # Layanan server (consultation, telegram)
    validation/              # Validasi bersama client/server
    prisma.ts                # Singleton PrismaClient
  components/
    ui/                      # Primitif reusable (ikon, SectionHeading, PageSection, TextLink)
    layout/                  # Navbar & Footer + bagian-bagiannya
    hero/                    # Hero, konten, preview, kartu progres
    services/                # ServiceCards & ServiceCard
    portfolio/               # PortfolioGrid, Filter, Card, Modal
    faq/                     # FaqList & FaqAccordionItem
    consultation/            # ContactForm, FormField, FormStatusMessage
    sections/                # Komposisi section per halaman
```
Build (`npm run build`) menjalankan `prisma generate` sebelum `next build` agar Prisma Client selalu terbaru saat deploy ke Vercel.

## Catatan keamanan
Jangan commit `.env` / secret key ke git. Secret yang sudah pernah dibagikan sebaiknya di-rotate di dashboard Supabase.
