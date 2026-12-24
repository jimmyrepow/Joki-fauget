import { prisma } from "@/lib/prisma";
import { DEFAULT_BOT_PROMO, getBotStatus } from "@/config/bot";
import { getAdminChatIds } from "@/lib/auth/telegram-admins";
import { sendTelegramMessage, sendTelegramToAdmins } from "@/lib/services/telegram";

export async function getOrCreatePromo() {
  const existing = await prisma.botPromo.findUnique({ where: { id: "default" } });
  if (existing) return existing;
  return prisma.botPromo.upsert({
    where: { id: "default" },
    update: {},
    create: { id: "default", message: DEFAULT_BOT_PROMO, ctaUrl: null, enabled: true },
  });
}

const INSTAGRAM_URL = "https://instagram.com/joki.tugas.pdg";

function isTelegramSafeUrl(url: string): boolean {
  if (!/^https?:\/\//i.test(url)) return false;
  try {
    const parsed = new URL(url);
    return !["localhost", "127.0.0.1", "0.0.0.0", "::1"].includes(parsed.hostname);
  } catch {
    return false;
  }
}

export function getPromoButtonUrl(ctaUrl: string | null): string {
  if (ctaUrl && isTelegramSafeUrl(ctaUrl)) return ctaUrl;
  const siteUrl = getBotStatus().siteUrl;
  if (siteUrl.startsWith("https://") && isTelegramSafeUrl(siteUrl)) return `${siteUrl}/#konsultasi`;
  return INSTAGRAM_URL;
}

export async function getBotSettings() {
  const [promo, subscriberCount, admins] = await Promise.all([
    getOrCreatePromo(),
    prisma.botSubscriber.count(),
    prisma.botAdmin.findMany({ orderBy: { createdAt: "asc" } }),
  ]);
  return {
    promo,
    subscriberCount,
    admins,
    effectiveAdmins: await getAdminChatIds(),
    status: { ...getBotStatus(), adminChatCount: (await getAdminChatIds()).length },
  };
}

export async function addBotAdmin(chatId: string, label?: string) {
  return prisma.botAdmin.upsert({
    where: { chatId },
    update: { label: label || undefined },
    create: { chatId, label: label || null },
  });
}

export async function removeBotAdmin(chatId: string) {
  return prisma.botAdmin.delete({ where: { chatId } });
}

export async function sendPromoToChat(chatId: string, promoMessage = "", ctaUrl?: string | null) {
  const promo = await getOrCreatePromo();
  const url = getPromoButtonUrl(ctaUrl === undefined ? promo.ctaUrl : ctaUrl);
  return sendTelegramMessage(promoMessage || promo.message, chatId, {
    reply_markup: {
      inline_keyboard: [[{ text: "💬 Konsultasi Sekarang", url }]],
    },
  });
}

export async function broadcastPromo(): Promise<{ sent: number; failed: number }> {
  const [promo, subscribers] = await Promise.all([
    getOrCreatePromo(),
    prisma.botSubscriber.findMany({ select: { chatId: true } }),
  ]);
  let sent = 0;
  let failed = 0;
  for (const subscriber of subscribers) {
    const result = await sendPromoToChat(subscriber.chatId, promo.message, promo.ctaUrl);
    if (result.ok) sent++;
    else failed++;
    await new Promise((resolve) => setTimeout(resolve, 60));
  }
  return { sent, failed };
}

export async function notifyAdminBot(message: string) {
  await sendTelegramToAdmins(message);
}
