export const DEFAULT_INSTAGRAM_URL = "https://www.instagram.com/jokii.tugas.pdg/";
export const DEFAULT_WHATSAPP = "083186076296";

export function normalizeInstagramUrl(value?: string | null): string {
  const raw = String(value ?? "").trim();
  if (!raw) return DEFAULT_INSTAGRAM_URL;
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://www.instagram.com/${raw.replace(/^@/, "").replace(/^instagram\.com\//i, "")}/`;
  try {
    const url = new URL(withProtocol);
    if (!/instagram\.com$/i.test(url.hostname) && !/\.instagram\.com$/i.test(url.hostname)) {
      return DEFAULT_INSTAGRAM_URL;
    }
    url.protocol = "https:";
    if (!url.pathname.endsWith("/")) url.pathname += "/";
    return url.toString();
  } catch {
    return DEFAULT_INSTAGRAM_URL;
  }
}

export function instagramHandleFromUrl(url?: string | null): string {
  try {
    const parsed = new URL(normalizeInstagramUrl(url));
    const part = parsed.pathname.split("/").filter(Boolean)[0];
    return part ? `@${part}` : "@jokii.tugas.pdg";
  } catch {
    return "@jokii.tugas.pdg";
  }
}

export function normalizeWhatsapp(value?: string | null): string {
  const digits = String(value ?? "").replace(/[^\d]/g, "");
  if (!digits) return DEFAULT_WHATSAPP;
  if (digits.startsWith("62")) return `0${digits.slice(2)}`;
  if (digits.startsWith("0")) return digits;
  return `0${digits}`;
}

export function whatsappLink(value?: string | null): string {
  const digits = normalizeWhatsapp(value).replace(/[^\d]/g, "");
  const wa = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${wa}`;
}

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
  `WhatsApp : ${whatsappLink(DEFAULT_WHATSAPP).replace("https://", "")}`,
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

export type BotStatus = {
  tokenConfigured: boolean;
  chatIdConfigured: boolean;
  adminChatCount: number;
  siteUrl: string;
};

export function getBotStatus(): BotStatus {
  const token = process.env.TELEGRAM_BOT_TOKEN || "";
  const chatId = process.env.TELEGRAM_CHAT_ID || "";
  const adminChatIds = (process.env.ADMIN_CHAT_IDS || chatId)
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  return {
    tokenConfigured: token.length > 10,
    chatIdConfigured: chatId.length > 3,
    adminChatCount: adminChatIds.length,
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  };
}
