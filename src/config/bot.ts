export const DEFAULT_BOT_PROMO = [
  "Halo! 👋 Selamat datang di Joki Fauget.",
  "",
  "Butuh bantuan tugas, laporan, olah data, website, desain, atau editing multimedia? Ceritakan kebutuhan Anda, kami bantu arahkan dengan hasil rapi dan tepat waktu.",
  "",
  "✨ Bisa konsultasi dulu sebelum memesan. Klik tombol di bawah untuk mulai.",
  "",
  "Instagram: @joki.tugas.pdg",
].join("\n");

export function getBotStatus() {
  const token = Boolean(process.env.TELEGRAM_BOT_TOKEN);
  const chatId = process.env.TELEGRAM_CHAT_ID || "";
  const adminChatIds = (process.env.ADMIN_CHAT_IDS || chatId)
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  return {
    tokenConfigured: token,
    chatIdConfigured: Boolean(chatId),
    adminChatCount: adminChatIds.length,
    siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  };
}
