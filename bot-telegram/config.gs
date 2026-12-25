// Konfigurasi bot Telegram Joki Fauget (Apps Script)
// Set nilai sensitif di Script Properties (Project Settings > Script properties):
// TELEGRAM_BOT_TOKEN, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SITE_URL
// Opsional: WEBHOOK_SECRET, ADMIN_CHAT_IDS (fallback darurat; admin utama di DB BotAdmin)
//
// PENTING: Pesan promo /start & broadcast dikelola di DATABASE (tabel BotPromo/BotBroadcast),
// bukan hardcode di sini. Edit lewat web admin atau menu bot Telegram.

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
    ADMIN_CHAT_IDS: p("ADMIN_CHAT_IDS", p("TELEGRAM_CHAT_ID", "")), // fallback darurat saja
    WEBHOOK_SECRET: p("WEBHOOK_SECRET", ""),
    BUCKET: "uploads",
    DEFAULT_INSTAGRAM_URL: "https://www.instagram.com/jokii.tugas.pdg/",
    DEFAULT_WHATSAPP: "083186076296",
    // Fallback minimal hanya jika row BotPromo di DB belum ada.
    DEFAULT_PROMO: "Halo! 👋 Selamat datang di Joki Fauget.\nKirim kebutuhan tugas kamu, admin siap bantu.\n\nWhatsApp: wa.me/6283186076296\nInstagram: https://www.instagram.com/jokii.tugas.pdg/"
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
