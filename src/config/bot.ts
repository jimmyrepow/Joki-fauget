export const DEFAULT_INSTAGRAM_URL = "https://www.instagram.com/jokii.tugas.pdg/";
export const DEFAULT_WHATSAPP = "083186076296";

export const DEFAULT_BOT_PROMO = [
  "🎓 JOKI TUGAS MURAH DAN BERKUALITAS - Tugas beres, hati tenang, harga ramah, dan nilai aman 💯",
  "",
  "Tugas kalian numpuk? Makin mendekati deadline? Tapi waktu dan tenaga tidak mendukung? Jangan dibawa pusing apalagi stress!!! Serahkan semuanya ke Teteh Aliyah si joki tugas profesional, teteh hadir menjadi solusi buat kalian!!! Teteh menerima joki tugas sekolah, kuliah, dan umum ✨",
  "",
  "📚 Layanan yang Teteh Kerjakan :",
  "• Skripsi ",
  "• Makalah",
  "• Artikel jurnal",
  "• Esai",
  "• KTI",
  "• Laporan",
  "• PPT",
  "• Modul ajar",
  "• Review jurnal/buku",
  "• Resume",
  "• Membuat/menjawab soal",
  "• Desain",
  "• Jasa ketik/tulis",
  "• Dan banyak lagi ",
  "",
  "🌈 Keunggulan :",
  "• Fast respon",
  "• Harga murah meriah",
  "• Hasil berkualitas ",
  "• Tepat waktu",
  "• Free revisi 1 × (Bebas waktu) / 2 × 24 Jam",
  "• Privasi aman",
  "",
  "📞 Info Lebih Lanjut :",
  "WhatsApp : wa.me/6283186076296",
  `Instagram : ${DEFAULT_INSTAGRAM_URL}`,
  "Channel Telegram :",
  "t.me/jokitugasmurahdanberkualitas",
  "",
  "Payment 💸 :",
  "- BRI ",
  "- DANA",
  "- GOPAY",
  "- SHOPEEPAY",
  "",
  "🕖 OPEN : 07.00 - 23.00 🕚",
].join("\n");

export function isPublicHttpUrl(value?: string | null): boolean {
  const url = String(value ?? "").trim();
  if (!/^https?:\/\//i.test(url)) return false;
  try {
    const host = new URL(url).hostname.toLowerCase();
    return !["localhost", "127.0.0.1", "0.0.0.0", "::1"].includes(host);
  } catch {
    return false;
  }
}

export function resolveInstagramUrl(value?: string | null): string {
  const url = String(value ?? "").trim();
  return isPublicHttpUrl(url) ? url : DEFAULT_INSTAGRAM_URL;
}

export function normalizeWhatsAppNumber(value?: string | null): string | null {
  const digits = String(value ?? "").replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  if (digits.startsWith("62")) return digits;
  if (digits.startsWith("8")) return `62${digits}`;
  return digits.length >= 8 && digits.length <= 15 ? digits : null;
}

export function buildWhatsAppUrl(value?: string | null): string | null {
  const phone = normalizeWhatsAppNumber(value || DEFAULT_WHATSAPP);
  return phone ? `https://wa.me/${phone}` : null;
}

export function instagramHandleFromUrl(url?: string | null): string {
  try {
    const path = new URL(resolveInstagramUrl(url)).pathname.replace(/\/+$/, "");
    const handle = path.split("/").filter(Boolean)[0];
    return handle ? `@${handle}` : "";
  } catch {
    return "";
  }
}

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
