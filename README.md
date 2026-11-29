# Joki Fauget — Landing Page

Situs tiga halaman (HTML + Bootstrap 5 via CDN) tanpa build tool:
Beranda, Layanan, dan Portfolio. Semua file dipisah per tanggung jawab agar
mudah dirawat, dan setiap halaman punya satu tujuan yang jelas.

## Struktur

```
index.html                 Beranda: hero, ringkasan layanan, preview portfolio, alur, FAQ ringkas, CTA WhatsApp
layanan.html               Katalog: 5 layanan, unggulan, estimasi biaya, keunggulan, FAQ, CTA WhatsApp
portfolio.html             Bukti: filter 12 project (4 website live), modal detail, CTA WhatsApp
robots.txt                 Pengarah crawler + lokasi sitemap
sitemap.xml                Daftar 3 halaman untuk mesin pencari
assets/
  css/
    tokens.css             SEMUA warna & token tema (light + dark)
    base.css               reset, tipografi, container, utility
    buttons.css            varian tombol
    navbar.css             header, menu, tombol tema
    hero.css               hero + mockup dashboard CSS
    cards.css              kartu dasar (.card-lift)
    services.css           section Layanan
    featured.css           tiga layanan unggulan (showcase visual)
    portfolio.css          filter, kartu project, pratinjau iframe live, modal detail
    workflow.css           Alur Kerja + Keunggulan
    pricing.css            kartu paket + kotak catatan
    faq.css                accordion FAQ
    contact.css            CTA akhir + kartu konsultasi WhatsApp
    footer.css             footer
    animations.css         reveal halus + prefers-reduced-motion
    responsive.css         mobile/tablet/desktop + hover:none
  js/
    config.js              PUSAT PENGATURAN (brand, kontak, tema, pesan)
    utils.js               helper: $, $$, escapeHtml()/escapeAttr(), waLink(), serviceMessage(), telLink()
    data.js                PUSAT ISI: 5 layanan, 3 unggulan, 12 portfolio (embed live), 10 FAQ
    theme.js               pengalih terang/gelap
    site.js                menaruh nilai config ke dalam halaman
    services.js            merender layanan & layanan unggulan dari data.js
    ui.js                  header, menu mobile, reveal, menu aktif, CTA
    portfolio.js           filter + modal portfolio (termasuk tautan website live)
    faq.js                 accordion FAQ
    main.js                titik masuk, memanggil semua modul
  img/
    favicon.svg
    apple-touch-icon.png   ikon iOS 180x180
    og-image.png           pratinjau saat link dibagikan (1200x630)
    paper-texture.svg      tekstur kertas untuk background terang
    paper-texture-dark.svg tekstur kertas untuk background navy
    portfolio/*.svg        8 thumbnail demo (ukuran 800x500); website live tidak memakai gambar
```

Semua teks dari `data.js` dan atribut data-attr di-escape lewat
`JF.utils.escapeHtml()`/`escapeAttr()` sebelum masuk ke `innerHTML`, kecuali
ikon SVG yang memang ditulis tetap di dalam kode.

Urutan `<link>` dan `<script>` di ketiga file HTML **tidak boleh diubah**:
`tokens.css` harus paling awal, `responsive.css` paling akhir, dan `main.js`
dimuat setelah semua modul.

## Peta halaman

| Halaman | Isi |
| --- | --- |
| `index.html` | Beranda: hero, 5 kartu layanan ringkas, 3 preview website live, cara pemesanan, 3 poin kepercayaan, 5 FAQ, CTA WhatsApp |
| `layanan.html` | 5 layanan lengkap, 3 unggulan, estimasi biaya, 6 keunggulan, 10 FAQ, CTA WhatsApp |
| `portfolio.html` | Filter 7 kategori + 12 project (4 website live, 8 demo), modal detail dengan tautan situs, CTA WhatsApp |

Menu aktif dihitung dari `data-page` pada `<body>` (`home`, `services`,
`portfolio`). Tautan lintas halaman memakai nama file, sedangkan `#konsultasi`
tetap tersedia sebagai anchor ke kartu kontak di setiap halaman.

Seluruh tombol utama (navbar, hero, kartu layanan, harga, footer, modal
portfolio) langsung membuka `wa.me` ke nomor di `config.js`. Tidak ada form.

### Website live di portfolio

Empat entri pertama di `JF.data.portfolio` memakai `live: true`, `url`, dan
`embed`. Pratinjau kartu dan modal memuat situs asli lewat iframe (bukan
screenshot/desain ulang):

| Project | URL | `embed` |
| --- | --- | --- |
| BDA Camp — rental tenda camping Padang | https://bda-camp.vercel.app/ | `true` |
| Telkom Akses Internship — absensi magang | https://inttern-telkom.vercel.app/ | `true` |
| Elegant Barbershop Solok | https://elegant-barber.vercel.app/ | `false` |
| BluDecor — dekorasi & wedding planner Padang | https://blu-decor.vercel.app/ | `false` |

`embed: true` = situs mengizinkan iframe, jadi tampil langsung di kartu/modal.
`embed: false` = situs mengirim `X-Frame-Options` / `frame-ancestors` yang
memblokir iframe, jadi kartu menampilkan domain + tombol **Buka Website Live**.
Semua entri live tetap punya badge hijau dan tautan **Buka Website Live**.
Delapan entri berikutnya tetap berupa demo ilustrasi bermuatan SVG.
Ubah judul/deskripsi/URL cukup di `data.js`.

### Tombol “Lihat Portfolio” di Beranda

Kartu preview memakai tautan langsung:

- Tombol `.btn-preview-link` mengarah ke `portfolio.html` di semua skenario.
- Tidak ada deteksi HTTP, peningkatan tautan, notifikasi fallback, atau
  kartu bergetar (`.notice`) lagi.
- Link tetap bekerja melalui `file://` maupun HTTP(S) selama ketiga file HTML
  berada dalam satu folder.
- Semua animasi tetap mengikuti `prefers-reduced-motion`.

## Yang paling sering diubah

| Kebutuhan | File |
| --- | --- |
| Nomor WhatsApp, Instagram, nama brand, tahun | `assets/js/config.js` |
| Warna brand / warna tema gelap | `assets/css/tokens.css` |
| Daftar layanan, portfolio & FAQ | `assets/js/data.js` |
| Thumbnail demo portfolio | `assets/img/portfolio/` + field `image`/`alt` di `data.js` |
| Situs live / izin iframe | field `url`, `live`, dan `embed` di `data.js` |
| Tekstur & warna background | `assets/img/paper-texture*.svg` + file CSS terkait |
| Teks Beranda | `index.html` |
| Teks halaman Layanan | `layanan.html` |
| Teks halaman Portfolio | `portfolio.html` |

### Kontak & konsultasi langsung

- Tidak ada form. Semua CTA membuka `https://wa.me/<nomor>?text=<pesan>`.
- `data-link="whatsapp"` → `site.js` mengisi href dari `contact.whatsapp`.
- `data-service="Kategori"` pada tautan yang sama → pesan memakai template
  `messages.category` dengan `{category}` diganti kategori tersebut.
- `data-link="tel"` → href `tel:` memakai nomor yang sama.
- `data-contact="whatsappDisplay"` → nomor tampil di halaman (CTA + footer).
- Jika `contact.whatsapp` dikosongkan, tautan WhatsApp disembunyikan agar
  tidak ada nomor palsu; tautan Instagram tetap berfungsi.
- Fallback href sudah ditulis di HTML/JS, jadi tombol tetap membuka WhatsApp
  walaupun JavaScript gagal dimuat.

### Nomor WhatsApp

`assets/js/config.js` → `contact.whatsapp` berisi `"6283186076296"`
(ditampilkan sebagai `083186076296` lewat `contact.whatsappDisplay`). Format
nomor: kode negara tanpa `+` dan tanpa spasi.

### SEO

- Setiap halaman punya `title`, `description`, `keywords`, `canonical`,
  `og:*`, dan `twitter:*` yang sudah memuat nomor WhatsApp.
- JSON-LD (`application/ld+json`) memuat `Organization`, `ContactPoint`,
  `ProfessionalService`, `WebSite`, `BreadcrumbList`, `ItemList`, dan
  `FAQPage`. Teks FAQ di JSON-LD mengikuti 10 FAQ yang tampil di halaman.
- `robots.txt` dan `sitemap.xml` tersedia di root.
- Domain yang dipakai di canonical, og:url, JSON-LD, dan sitemap adalah
  `https://jokifauget.id`. **Ubah semua kemunculan domain itu** jika deploy
  memakai domain lain.
- portfolio.js memberi `alt` deskriptif pada thumbnail demo, `title` pada iframe
  live, dan `aria-label` pada tautan website live.

### Gambar & tekstur

- Thumbnail portfolio demo memakai SVG flat 800x500. Tambah item demo cukup
  duplikasi objek di `JF.data.portfolio` dan isi `image` serta `alt`.
- Item live tidak punya `image`: pratinjamuanya adalah iframe ke `url` asli.
- Tekstur kertas berupa halftone + serat halus, tile 240x240 px, opasitas
  `0.022–0.055` (sudah ada di dalam SVG). Dipasang lewat token
  `--paper-texture` di `tokens.css`, lalu dipakai `base.css` dan komponen
  terkait; token berganti otomatis saat tema gelap aktif.
- `og:image` memakai URL absolut `https://jokifauget.id/assets/img/og-image.png`
  agar terbaca oleh WhatsApp/Instagram. Sesuaikan domain bila berbeda.

### Animasi & kenyamanan

- Reveal: `translateY(12px)` dan 0.45s, delay maksimal 0.25s.
- Hover diubah tipis (1–2px); efek hover dimatikan pada perangkat sentuh
  lewat `@media (hover: none)` di `responsive.css`.
- Tombol punya umpan balik tekan `:active { transform: scale(...) }`.
- `prefers-reduced-motion` mematikan seluruh animasi bagi pengguna yang
  memintanya.

### Tema terang/gelap

- Dipilih dari tombol di navbar, disimpan di `localStorage` (kunci `jf-theme`).
- Bila belum pernah memilih, tema memakai `config.theme.default` (`"light"`).
- Jika default diubah ke `"dark"`, ubah juga nilai `saved || "light"` pada
  skrip anti-kedip di `<head>` setiap halaman agar tidak berkedip.
- Skrip kecil di `<head>` menerapkan tema sebelum render agar tidak berkedip,
  menambah kelas `js` ke `<html>`, dan memvalidasi nilai tersimpan.
- Kelas `js` hanya dipakai untuk reveal; tanpa itu konten tetap terlihat.

Komponen memakai token (`--surface`, `--text`, `--line`, `--accent`,
`--accent-text`, `--header-offset`, `--paper-texture`, dst.),
jadi menambah warna baru cukup di `tokens.css` pada kedua blok tema.

## Menambah modul JS baru

1. Buat `assets/js/nama.js` dengan pola:

   ```js
   window.JF = window.JF || {};
   (function (JF) {
     "use strict";
     JF.nama = { init: function () { /* ... */ } };
   })(window.JF);
   ```

2. Muat di ketiga file HTML sebelum `main.js`.
3. Daftarkan `"nama"` di array `MODULES` pada `assets/js/main.js`.
