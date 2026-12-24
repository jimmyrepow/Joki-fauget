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
1. Validasi server-side (nama, kontak, detail).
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
- Konten/daftar layanan/portfolio/FAQ: `src/data/site.ts`
- Nomor WhatsApp (opsional, untuk tombol WA): `site.whatsapp` di `src/data/site.ts` (format `628xxxxxxxxxx`).

## Catatan keamanan
Jangan commit `.env` / secret key ke git. Secret yang sudah pernah dibagikan sebaiknya di-rotate di dashboard Supabase.
