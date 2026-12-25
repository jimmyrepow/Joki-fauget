// Konfigurasi bot Telegram Joki Fauget (Apps Script)
// Set nilai sensitif di Script Properties (Project Settings > Script properties):
// TELEGRAM_BOT_TOKEN, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY,
// SITE_URL, ADMIN_CHAT_IDS (opsional, koma), WEBHOOK_SECRET (opsional)

var CFG = (function () {
  var props = PropertiesService.getScriptProperties();
  function p(key, fallback) {
    var v = props.getProperty(key);
    return v === null || v === undefined || String(v).trim() === "" ? (fallback || "") : String(v).trim();
  }
  var site = p("SITE_URL", p("NEXT_PUBLIC_SITE_URL", "http://localhost:3000")).replace(/\/+$/, "");
  return {
    TOKEN: p("TELEGRAM_BOT_TOKEN", ""),
    SUPABASE_URL: p("SUPABASE_URL", p("NEXT_PUBLIC_SUPABASE_URL", "")),
    SUPABASE_KEY: p("SUPABASE_SERVICE_ROLE_KEY", p("SUPABASE_SECRET_KEY", "")),
    SITE_URL: site,
    ADMIN_CHAT_IDS: p("ADMIN_CHAT_IDS", p("TELEGRAM_CHAT_ID", "")),
    WEBHOOK_SECRET: p("WEBHOOK_SECRET", ""),
    BUCKET: "uploads",
    DEFAULT_INSTAGRAM_URL: "https://www.instagram.com/jokii.tugas.pdg/",
    DEFAULT_WHATSAPP: "083186076296",
    DEFAULT_PROMO: [
      "🎓 JOKI TUGAS MURAH DAN BERKUALITAS - Tugas beres, hati tenang, harga ramah, dan nilai aman ✨",
      "",
      "Tugas kalian numpuk? Makin mendekati deadline? Tapi waktu dan tenaga tidak mendukung? Jangan dibawa pusing apalagi stress!!! Serahkan semuanya ke Teteh Aliyah si joki tugas profesional, teteh hadir menjadi solusi buat kalian!!! Teteh menerima joki tugas sekolah, kuliah, dan umum 💕",
      "",
      "📝 Layanan yang Teteh Kerjakan :",
      "✅ Skripsi",
      "✅ Makalah",
      "✅ Artikel jurnal",
      "✅ Esai",
      "✅ KTI",
      "✅ Laporan",
      "✅ PPT",
      "✅ Modul ajar",
      "✅ Review jurnal/buku",
      "✅ Resume",
      "✅ Membuat/menjawab soal",
      "✅ Desain",
      "✅ Jasa ketik/tulis",
      "✅ Dan banyak lagi",
      "",
      "🌟 Keunggulan :",
      "✅ Fast respon",
      "✅ Harga murah meriah",
      "✅ Hasil berkualitas",
      "✅ Tepat waktu",
      "✅ Free revisi 1× (Bebas waktu) / 2× 24 Jam",
      "✅ Privasi aman",
      "",
      "📲 Info Lebih Lanjut :",
      "WhatsApp : wa.me/6283186076296",
      "Instagram : https://www.instagram.com/jokii.tugas.pdg/",
      "Channel Telegram :",
      "t.me/jokitugasmurahdanberkualitas",
      "",
      "Payment 💸 :",
      "- BRI ",
      "- DANA",
      "- GOPAY",
      "- SHOPEEPAY",
      "",
      "🕐 OPEN : 07.00 - 23.00 🕐"
    ].join("\n")
  };
})();

function cfgAdminIds() {
  return String(CFG.ADMIN_CHAT_IDS || "")
    .split(",")
    .map(function (s) { return String(s || "").trim(); })
    .filter(Boolean);
}

function cfgMissing() {
  var missing = [];
  if (!CFG.TOKEN) missing.push("TELEGRAM_BOT_TOKEN");
  if (!CFG.SUPABASE_URL) missing.push("SUPABASE_URL");
  if (!CFG.SUPABASE_KEY) missing.push("SUPABASE_SERVICE_ROLE_KEY");
  return missing;
}
