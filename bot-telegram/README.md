# Bot Telegram Joki Fauget

Bot polling mandiri yang **aktif terus**: melayani `/start` untuk calon klien dengan promosi + tombol inline, sekaligus panel admin berbasis **tombol inline & keyboard** di chat privat **maupun per topik grup** (forum). Perintah slash tetap didukung.

## Menjalankan
1. Isi `TELEGRAM_BOT_TOKEN`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, dan `NEXT_PUBLIC_SITE_URL` di `.env` root (atau `bot-telegram/.env`).
2. **Sebelum** menjalankan bot, kirim `/start` ke bot lalu jalankan `npm run bot:chatid` agar `TELEGRAM_CHAT_ID` dan `ADMIN_CHAT_IDS` terisi otomatis (supaya pesan `/start` tidak terserap polling bot).
3. Jalankan:
   ```bash
   npm run bot:telegram
   ```
4. **Admin tersimpan di database** (`BotAdmin`, kolom `chatId` & `username`), bukan hanya `.env`. `ADMIN_CHAT_IDS`/`TELEGRAM_CHAT_ID` di `.env` otomatis disinkronkan ke database saat bot/web mulai. Tambah, edit, atau hapus admin lewat tombol **👥 Admin Bot** di Telegram atau web `/admin` (username `@jimmyyran` terhubung ke chat ID `7870070178`). Jika username belum bisa di-resolve, chat ID otomatis terisi saat akun itu mengirim pesan ke bot.

## Topik Grup (Forum)
- Setiap pesan/topik grup dicatat terpisah di `BotSubscriber` dengan kunci `chatId:messageThreadId`, `isTopic = true`, `chatTitle`, dan `messageThreadId`.
- Semua balasan bot (promo, menu, tombol, notifikasi siaran) membawa `message_thread_id` sesuai topik asal, sehingga tidak salah masuk ke topik lain atau General.
- `/chatid` menampilkan **Chat ID**, **Topic ID**, dan **@username**.
- Menu **📑 Topik** menampilkan target privat & topik grup yang bisa langsung dipilih untuk membuat broadcast khusus.

## Antarmuka tombol
- **Publik (`/start`)**: promosi + `💬 Chat WhatsApp Admin` (`wa.me/6283186076296`), `📍 Instagram @jokii.tugas.pdg`, `🆔 Chat ID Saya`; keyboard bawah `💬 Konsultasi` / `🆔 Chat ID`.
- **Admin**: keyboard bawah `📊 Menu`, `📢 Promosi`, `📣 Siaran`, `👥 Admin`, `📩 Lead`, `🔗 Review`, `⭐ Testimoni`, `🆔 Chat ID`.
- **📊 Menu**: tombol inline ke Promosi, Broadcast, Admin Bot, Topik, Lead, Review, Testimoni, Buat Request, Website, Tutup Menu.
- **📢 Promosi**: pratinjau `/start`, ubah teks, atur tombol CTA, atur nomor WhatsApp, atur URL Instagram, aktif/nonaktif, siaran dengan konfirmasi. Semua data tersimpan di tabel `BotPromo`.
- **📣 Broadcast (CRUD penuh)**: buat (`➕`), edit (`✏️`), hapus (`🗑`), kirim (`📤`) template tersimpan di tabel `BotBroadcast`; atur judul, pesan, CTA, dan target (`all`, `private`, `topics`, `chat`, `topic`).
- **👥 Admin Bot**: daftar admin DB + tombol `✏️ Edit` dan `➖ Hapus`, tombol `➕ @username` dari chat terbaru, serta tambah/hapus manual.
- Setiap alur input punya tombol `❌ Batal` dan `◀️ Menu Utama`.

## Promosi & Broadcast dari Web
- `/admin` → tab **Bot Telegram**: edit promosi `/start`, CRUD template broadcast, kirim per template/target, kelola admin DB, lihat daftar chat & topik grup.
- API: `GET/PATCH/POST /api/admin/bot`, `GET/POST/PATCH/DELETE /api/admin/bot/broadcasts`, `GET/POST/DELETE /api/admin/bot/admins`.

## Perintah slash (kompatibel)
| Perintah | Fungsi |
| --- | --- |
| `/start` / `/help` | Promosi publik + tombol |
| `/chatid` | Chat ID, Topic ID, @username |
| `/menu` | Panel tombol admin |
| `/admins`, `/adminadd <@username|chatId>`, `/adminremove <id>` | Kelola admin DB |
| `/promosi`, `/promosi <teks>`, `/promosi url <link|->`, `/promosi on|off`, `/promosi broadcast` | Kelola promo `/start` |
| `/broadcast`, `/broadcast send <id>` | Panel & kirim template broadcast |
| `/leads [n]`, `/reviews`, `/testimoni [n]`, `/request Nama | Kontak`, `/batal` | Operasional harian |

## Review + foto lewat Telegram
1. Ketik `/request Nama Klien | 0812xxxx` — bot membuat tautan review publik.
2. Balas pesan bot itu dengan **foto + caption review** (minimal 10 karakter).
3. Bot mengunggah foto ke bucket Supabase Storage `uploads/telegram`, menyimpan `Testimonial` (`published: true`, `source: "telegram"`), lalu menandai `ReviewRequest.status = "REPLIED"`.

## Notifikasi otomatis dari website
Website memakai `TELEGRAM_BOT_TOKEN` yang sama untuk notifikasi lead baru & permintaan review (`src/lib/services/telegram.ts`), dikirim ke seluruh `chatId` admin di database (`getAdminChatIds()`) + `ADMIN_CHAT_IDS` cadangan.
