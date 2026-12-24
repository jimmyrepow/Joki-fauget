# Bot Telegram Joki Fauget

Bot polling mandiri untuk admin: pantau lead, kelola permintaan review, dan terima review + foto langsung dari Telegram ke Supabase.

## Menjalankan
1. Isi `TELEGRAM_BOT_TOKEN`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, dan `NEXT_PUBLIC_SITE_URL` di `.env` root (atau `bot-telegram/.env`).
2. **Sebelum** menjalankan bot, kirim `/start` ke bot di Telegram lalu jalankan `npm run bot:chatid` agar `TELEGRAM_CHAT_ID` dan `ADMIN_CHAT_IDS` terisi otomatis (lakukan ini dulu agar pesan `/start` tidak terserap bot polling).
3. Jalankan:
   ```bash
   npm run bot:telegram
   ```
3. Opsional: batasi chat admin dengan `ADMIN_CHAT_IDS=123456789,987654321`. Jika kosong, hanya `TELEGRAM_CHAT_ID` yang diizinkan.

## Perintah
| Perintah | Fungsi |
| --- | --- |
| `/start` | Daftar perintah |
| `/leads [n]` | Tampilkan `n` lead terbaru (default 5, maks 20) |
| `/reviews` | Daftar permintaan review + tautan `/review/<token>` |
| `/request Nama | Kontak` | Buat `ReviewRequest` baru dan aktifkan mode foto review |
| `/testimoni [n]` | Tampilkan `n` testimoni terbaru |
| `/batal` | Batalkan mode foto review |

## Review + foto lewat Telegram
1. Ketik `/request Nama Klien | 0812xxxx` — bot membuat tautan review publik.
2. Balas pesan bot itu dengan **foto + caption review** (minimal 10 karakter).
3. Bot mengunggah foto ke bucket Supabase Storage `uploads/telegram`, menyimpan `Testimonial` (`published: true`, `source: "telegram"`), lalu menandai `ReviewRequest.status = "REPLIED"`.

## Notifikasi otomatis dari website
Website memakai `TELEGRAM_BOT_TOKEN` yang sama untuk mengirim notifikasi lead baru (`src/lib/services/telegram.ts`). Saat ada permintaan review baru dari panel admin, notifikasi dikirim ke `ADMIN_CHAT_IDS` (atau `TELEGRAM_CHAT_ID`) berisi tautan `/review/<token>`.
