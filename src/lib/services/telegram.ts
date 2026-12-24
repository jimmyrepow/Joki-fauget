import type { TelegramNotificationResult } from "@/types/consultation";
import { getAdminChatIds } from "@/lib/auth/telegram-admins";

export type LeadNotification = {
  id: string;
  detail: string;
};

export type TelegramConfig = {
  token: string;
  chatId: string;
};

export function getTelegramConfig(): TelegramConfig | null {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return null;
  return { token, chatId };
}

export function formatLeadMessage(lead: LeadNotification): string {
  return [
    "📩 LEAD BARU - Joki Fauget",
    "",
    `ID: ${lead.id}`,
    "",
    "Detail:",
    lead.detail,
  ].join("\n");
}

export async function sendTelegramMessage(
  text: string,
  chatIdOverride?: string,
  extra?: Record<string, unknown>,
): Promise<TelegramNotificationResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = chatIdOverride || process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return {
      ok: false,
      skipped: true,
      reason: "TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID belum diisi",
    };
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
        ...(extra || {}),
      }),
      cache: "no-store",
    });

    const data = (await response.json().catch(() => ({}))) as {
      ok?: boolean;
      description?: string;
    };

    if (!response.ok || !data?.ok) {
      return {
        ok: false,
        skipped: false,
        reason: data?.description || `Telegram HTTP ${response.status}`,
      };
    }

    return { ok: true, skipped: false };
  } catch (error) {
    return {
      ok: false,
      skipped: false,
      reason: error instanceof Error ? error.message : "Telegram request error",
    };
  }
}

export async function sendTelegramToAdmins(text: string): Promise<void> {
  const chatIds = await getAdminChatIds();
  await Promise.all(chatIds.map((chatId) => sendTelegramMessage(text, chatId).catch(() => undefined)));
}
