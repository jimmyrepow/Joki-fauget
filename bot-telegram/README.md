# Bot Telegram Joki Fauget

Bot polling mandiri yang **aktif terus**: melayani `/start` untuk calon klien dengan pesan promosi + tombol inline, sekaligus jadi panel admin berbasis **tombol inline & keyboard** (perintah slash tetap didukung).

## Menjalankan
1. Isi `TELEGRAM_BOT_TOKEN`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, dan `NEXT_PUBLIC_SITE_URL` di `.env` root (atau `bot-telegram/.env`).
2. **Sebelum** menjalankan bot, kirim `/start` ke bot lalu jalankan `npm run bot:chatid` agar `TELEGRAM_CHAT_ID` dan `ADMIN_CHAT_IDS` terisi otomatis (supaya pesan `/start` tidak terserap polling bot).
3. Jalankan:
   ```bash
   npm run bot:telegram
   ```
4. Admin efektif = gabungan `ADMIN_CHAT_IDS`/`TELEGRAM_CHAT_ID` di `.env` + tabel `BotAdmin`. Tambah/hapus admin bisa lewat tab **Bot Telegram** di `/admin` atau perintah `/adminadd`, `/adminremove`, `/admins`. Jika keduanya kosong, perintah admin ditolak, tetapi `/start` tetap publik.

## Promosi (bisa diatur di web & Telegram)
- **Web admin**: `/admin` → tab **Bot Telegram** → ubah pesan, URL tombol, status aktif, kirim contoh, atau siarkan ke semua subscriber.
- **Telegram (admin)**:
  | Perintah | Fungsi |
  | --- | --- |
  | `/promosi` | Lihat promosi saat ini + panduan |
  | `/promosi <teks>` | Ganti pesan promosi `/start` |
  | `/promosi url <link>` | Ganti tombol CTA; `/promosi url -` reset ke form konsultasi |
  | `/promosi on` / `/promosi off` | Aktif/nonaktifkan promosi otomatis |
  | `/promosi broadcast` | Siarkan promo ke semua chat yang pernah membuka bot |

Setiap chat yang menekan `/start` atau mengirim pesan tercatat di tabel `BotSubscriber`, sehingga bisa disiaran ulang kapan saja. Saat bot menyala, bot mengirim ping status ke chat admin.

## Antarmuka tombol
- **Publik (`/start`)**: pesan promosi + tombol inline `💬 Konsultasi Sekarang`, `📍 Instagram @joki.tugas.pdg`, `🆔 Chat ID Saya`, plus keyboard bawah `💬 Konsultasi` / `🆔 Chat ID`.
- **Admin**: keyboard bawah `📊 Menu`, `📢 Promosi`, `👥 Admin`, `📩 Lead`, `🔗 Review`, `🆔 Chat ID`.
- **📊 Menu**: tombol inline ke `📢 Promosi`, `👥 Admin Bot`, `📩 Lead`, `🔗 Review`, `⭐ Testimoni`, `📝 Buat Request`, `🌐 Buka Website`, `❌ Tutup Menu`.
- **📢 Promosi**: tombol `👁 Pratinjau /start`, `✏️ Ubah Teks`, `🔗 Atur Tombol`, `🟢/🔴 Aktif`, `📤 Siarkan` (dengan konfirmasi), `◀️ Menu Utama`.
- **👥 Admin Bot**: daftar admin + tombol `➖ Hapus` per admin, tombol `➕ Tambah` per chat terbaru (cukup tap, tidak perlu ketik ID), serta `⌨️ Tambah Manual` / `⌨️ Hapus Manual`.
- Setiap alur input (ubah teks, URL, tambah/hapus admin, buat request) punya tombol `❌ Batal` dan `◀️ Menu Utama`.

## Perintah publik
- `/start` atau `/help` — pesan promosi + tombol konsultasi (diambil dari tabel `BotPromo`).

## Perintah admin
| Perintah | Fungsi |
| --- | --- |
| `/chatid` | Lihat chat ID sendiri (publik, untuk daftar jadi admin) |
| `/admins` | Daftar admin bot + chat terbaru yang bisa ditambahkan |
| `/adminadd <chatId> [label]` | Tambah admin bot (tersimpan di tabel `BotAdmin`, langsung dikirimi notifikasi) |
| `/adminremove <chatId>` | Hapus admin bot dari database |
| `/menu` | Daftar perintah admin |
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
Website memakai `TELEGRAM_BOT_TOKEN` yang sama untuk notifikasi lead baru (`src/lib/services/telegram.ts`) dan permintaan review baru, dikirim ke `ADMIN_CHAT_IDS` (atau `TELEGRAM_CHAT_ID`).
