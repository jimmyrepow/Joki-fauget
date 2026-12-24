export type Service = {
  slug: string; num: string; title: string; desc: string; short: string; cta: string; value: string; items: string[]; wide?: boolean;
};
export type Portfolio = {
  slug: string; title: string; category: string; categoryLabel: string; image: string; alt: string; desc: string; points: string[];
};
export type Faq = { q: string; a: string };

export const services: Service[] = [
  { num:"01", slug:"akademik", title:"Bantuan Akademik", desc:"Pendampingan untuk berbagai kebutuhan belajar, penyusunan materi, dan pengembangan karya akademik.", short:"Tugas, esai, skripsi, dan pendampingan belajar.", cta:"Konsultasi Akademik", value:"Akademik", items:["Tugas sekolah dan kuliah","Esai dan makalah","Jurnal dan karya ilmiah","Skripsi: konsultasi, editing, formatting, analisis","PPT presentasi","Review dan proofreading"] },
  { num:"02", slug:"web", title:"Website & Programming", desc:"Pengembangan website, sistem, dan solusi programming sesuai kebutuhan project.", short:"Website, sistem informasi, coding, dan database.", cta:"Konsultasi Website", value:"Website & Programming", items:["Landing page dan company profile","Website booking dan toko online","Sistem informasi dan website custom","CRUD dan database","Bantuan coding dan debugging"] },
  { num:"03", slug:"data", title:"Data Processing", desc:"Membantu mengolah data menjadi informasi yang lebih terstruktur, mudah dipahami, dan siap digunakan.", short:"Excel, analisis, grafik, dan dashboard.", cta:"Konsultasi Data", value:"Olah Data", items:["Input dan rekap data","Excel dan spreadsheet","Data cleaning","Analisis data, grafik, dan visualisasi","Dashboard dan pengolahan laporan"] },
  { num:"04", slug:"desain", title:"Dokumen & Desain", desc:"Berbagai kebutuhan dokumen dan desain visual yang rapi, menarik, dan sesuai kebutuhan.", short:"PPT, poster, CV, dan formatting dokumen.", cta:"Konsultasi Desain", value:"Dokumen & Desain", items:["Editing dan formatting dokumen","Desain presentasi dan poster","CV dan portofolio","Layout dokumen","Desain visual lainnya"] },
  { num:"05", slug:"multimedia", title:"Multimedia & Kreatif", desc:"Solusi editing dan kebutuhan kreatif untuk konten maupun project.", short:"Editing video, gambar, dan konten kreatif.", cta:"Konsultasi Project", value:"Multimedia & Kreatif", wide:true, items:["Editing video","Video presentasi","Editing gambar","Konten media sosial","Kebutuhan multimedia dan kreatif lainnya"] },
];

export const categories = [
  { key:"all", label:"Semua" }, { key:"web", label:"Website" }, { key:"data", label:"Data" },
  { key:"akademik", label:"Akademik" }, { key:"desain", label:"Desain" }, { key:"multimedia", label:"Multimedia" },
];

export const portfolio: Portfolio[] = [
  { slug:"landing-page-kafe", title:"Landing Page Kafe", category:"web", categoryLabel:"Website", image:"/images/portfolio/landing-page-kafe.svg", alt:"Demo landing page kafe", desc:"Halaman promosi satu halaman dengan menu, galeri, dan tombol pemesanan.", points:["Desain responsif","Bagian menu dan galeri","Tombol pesan ke WhatsApp"] },
  { slug:"company-profile-studio", title:"Company Profile Studio", category:"web", categoryLabel:"Website", image:"/images/portfolio/company-profile-studio.svg", alt:"Demo company profile studio", desc:"Profil usaha dengan halaman layanan, portofolio, dan formulir kontak.", points:["Struktur halaman jelas","Formulir kontak","Optimasi tampilan mobile"] },
  { slug:"dashboard-penjualan", title:"Dashboard Penjualan", category:"data", categoryLabel:"Data", image:"/images/portfolio/dashboard-penjualan.svg", alt:"Demo dashboard penjualan", desc:"Rekap penjualan bulanan dengan ringkasan angka dan grafik tren.", points:["Ringkasan metrik","Grafik tren bulanan","Filter periode"] },
  { slug:"rekap-data-survei", title:"Rekap Data Survei", category:"data", categoryLabel:"Data", image:"/images/portfolio/rekap-data-survei.svg", alt:"Demo rekap data survei", desc:"Data mentah kuesioner dirapikan menjadi tabel rekap siap analisis.", points:["Pembersihan data","Tabel rekap","Ringkasan hasil"] },
  { slug:"formatting-skripsi", title:"Formatting Skripsi", category:"akademik", categoryLabel:"Akademik", image:"/images/portfolio/formatting-skripsi.svg", alt:"Demo formatting skripsi", desc:"Penyesuaian format halaman, daftar isi, sitasi, dan penomoran sesuai pedoman kampus.", points:["Format sesuai pedoman","Daftar isi otomatis","Pemeriksaan sitasi"] },
  { slug:"poster-kegiatan", title:"Poster Kegiatan", category:"desain", categoryLabel:"Desain", image:"/images/portfolio/poster-kegiatan.svg", alt:"Demo poster kegiatan", desc:"Poster acara dengan hierarki informasi yang jelas dan mudah dibaca.", points:["Hierarki teks","Versi cetak dan media sosial","Revisi sesuai masukan"] },
  { slug:"cv-portofolio", title:"CV & Portofolio", category:"desain", categoryLabel:"Desain", image:"/images/portfolio/cv-portofolio.svg", alt:"Demo CV portofolio", desc:"CV satu halaman dan portofolio ringkas untuk kebutuhan melamar kerja.", points:["Tata letak rapi","Versi PDF","Mudah diperbarui"] },
  { slug:"video-profil-produk", title:"Video Profil Produk", category:"multimedia", categoryLabel:"Multimedia", image:"/images/portfolio/video-profil-produk.svg", alt:"Demo video profil produk", desc:"Video pendek berisi potongan produk, teks penjelas, dan musik latar.", points:["Editing dan transisi","Teks penjelas","Format vertikal dan horizontal"] },
];

export const faqs: Faq[] = [
  { q:"Layanan apa saja yang tersedia?", a:"Tersedia lima kategori: Bantuan Akademik, Website & Programming, Data Processing, Dokumen & Desain, serta Multimedia & Kreatif. Pilih kategori yang paling mendekati kebutuhan Anda, lalu jelaskan detailnya di form konsultasi." },
  { q:"Bagaimana cara memesan?", a:"Cukup isi form konsultasi dengan topik, detail, dan kontak yang bisa dihubungi. Setelah itu permintaan Anda tersimpan dan kami bisa menindaklanjuti melalui WhatsApp atau Instagram." },
  { q:"Bisa konsultasi dulu sebelum memesan?", a:"Bisa. Gunakan kolom detail pada form untuk menjelaskan kebutuhan, lalu kami bantu arahkan kategori dan cakupan pekerjaan yang paling sesuai." },
  { q:"Berapa biayanya?", a:"Biaya disesuaikan dengan jenis pekerjaan, kompleksitas, dan tenggat waktu. Kami belum mencantumkan angka tetap agar estimasi bisa dibuat lebih tepat setelah kebutuhan Anda jelas." },
  { q:"Apakah revisi termasuk?", a:"Termasuk selama masih dalam batas cakupan yang disepakati di awal. Jelaskan preferensi dan contoh referensi sejak awal agar hasil lebih dekat dengan harapan Anda." },
  { q:"Berapa lama pengerjaannya?", a:"Waktu pengerjaan bergantung pada kompleksitas dan antrean project. Perkiraan waktu akan disampaikan setelah detail pekerjaan diterima dan cakupannya disetujui bersama." },
  { q:"Bisa meminta layanan yang tidak ada dalam daftar?", a:"Bisa. Selama masih berkaitan dengan akademik, website, data, dokumen/desain, atau multimedia, tulis permintaan Anda pada kolom detail." },
  { q:"File atau data dikirim seperti apa?", a:"Kirim file pendukung melalui kanal komunikasi yang digunakan setelah form diisi. Pastikan file mudah dibuka dan sertakan catatan singkat mengenai bagian yang perlu dibantu." },
  { q:"Pengerjaannya bisa dilakukan online?", a:"Ya. Seluruh proses konsultasi, pengiriman file, revisi, dan serah terima hasil dapat dilakukan secara online." },
];

export const site = {
  name: "Joki Fauget",
  tagline: "Tugas & Project",
  description: "Bantuan akademik, website, olah data, dokumen, desain, dan multimedia. Konsultasi mudah, hasil rapi.",
  whatsapp: "", // isi nomor format 628xxx untuk aktifkan tombol WA
  instagram: "joki.tugas.pdg",
  instagramHandle: "@joki.tugas.pdg",
};
