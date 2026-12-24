# Bot Telegram Joki Fauget

Bot polling mandiri yang **aktif terus**: melayani `/start` untuk calon klien dengan promosi + tombol inline, sekaligus panel admin berbasis **tombol inline & keyboard** di chat privat **maupun per topik grup** (forum). Perintah slash tetap didukung.

## Menjalankan
1. Isi `TELEGRAM_BOT_TOKEN`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, dan `NEXT_PUBLIC_SITE_URL` di `.env` root (atau `bot-telegram/.env`).
2. **Sebelum** menjalankan bot, kirim `/start` ke bot lalu jalankan `npm run bot:chatid` agar `TELEGRAM_CHAT_ID` dan `ADMIN_CHAT_IDS` terisi otomatis (supaya pesan `/start` tidak terserap polling bot).
3. Jalankan bot di proses/terminal terpisah:
   ```bash
   npm run bot:telegram
   ```
   Proses ini harus tetap hidup. Website Next.js/serverless tidak menjalankan polling bot secara otomatis. Saat deploy, jalankan sebagai worker/layanan persisten dengan process manager dan restart otomatis; pastikan hanya ada satu instance bot dengan token yang sama.
4. **Admin tersimpan di database** (`BotAdmin`, kolom `chatId` & `username`), bukan hanya `.env`. `ADMIN_CHAT_IDS`/`TELEGRAM_CHAT_ID` di `.env` otomatis disinkronkan ke database saat bot/web mulai. Tambah, edit, atau hapus admin lewat tombol **👥 Admin Bot** di Telegram atau web `/admin` (username `@jimmyyran` terhubung ke chat ID `7870070178`). Jika username belum bisa di-resolve, chat ID otomatis terisi saat akun itu mengirim pesan ke bot.

## Diagnostik
- Startup memeriksa token Telegram dan koneksi/tabel Supabase. Pastikan `TELEGRAM_BOT_TOKEN`, `SUPABASE_URL` (atau `NEXT_PUBLIC_SUPABASE_URL`), serta `SUPABASE_SERVICE_ROLE_KEY` (atau `SUPABASE_SECRET_KEY`) tersedia pada lingkungan proses bot.
- Bot memakai long polling. Jika webhook Telegram masih terpasang, bot akan menghapus webhook tersebut tanpa membuang update tertunda.
- Jika log menampilkan konflik `getUpdates`, hentikan instance bot atau skrip lain yang memakai token yang sama, kemudian jalankan satu instance saja.
- Untuk memastikan bot masih aktif, cek log proses `npm run bot:telegram`. Telegram hanya menerima update ketika proses polling ini berjalan.

## Topik Grup (Forum) & Target Siaran
- **Target siaran mencakup 3 jenis**: chat privat (DM), grup biasa (tanpa topik), dan setiap topik grup (forum). Semua target tercatat terpisah di `BotSubscriber` dengan kunci `chatId:messageThreadId`.
- **Chat privat**: tercatat otomatis saat pengguna mengirim `/start` atau pesan apa pun ke bot.
- **Grup biasa**: tercatat otomatis saat bot ditambahkan ke grup (`my_chat_member`) atau saat ada `/start` di grup.
- **Setiap topik grup**: tercatat saat ada `/start`, `/chatid`, atau `/menu` di topik itu. Karena Bot API tidak punya daftar topik, matikan privacy mode lewat BotFather (`/setprivacy` → Disable) bila ingin bot mencatat topik dari pesan biasa, atau kirim `/start` di tiap topik. Admin juga bisa mengisi Chat ID + Topic ID manual di editor broadcast.
- Semua balasan bot (promo, menu, tombol, notifikasi siaran) membawa `message_thread_id` sesuai topik asal, sehingga tidak salah masuk ke topik lain atau General.
- `/chatid` menampilkan **Chat ID**, **Topic ID**, dan **@username**.
- Menu **📑 Topik** menampilkan jumlah serta daftar target DM, grup biasa, dan topik grup yang bisa langsung dipilih untuk membuat broadcast khusus.
- Scope broadcast: `all` (semua DM + grup biasa + topik), `private` (DM saja), `groups` (grup biasa saja), `topics` (semua topik grup), `chat` (satu chat/grup tanpa topik), `topic` (satu topik tertentu).

## Antarmuka tombol
- **Publik (`/start`)**: promosi + `💬 Chat WhatsApp Admin` (`wa.me/6283186076296`), `📍 Instagram @jokii.tugas.pdg`, `🆔 Chat ID Saya`; keyboard bawah `💬 Konsultasi` / `🆔 Chat ID`. Pengguna non-admin hanya melihat menu terbatas ini (tanpa tombol/menu admin) dan tidak bisa memakai aksi admin.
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
