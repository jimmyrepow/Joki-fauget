export function getTelegramConfig() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return null;
  return { token, chatId };
}

export async function sendTelegramMessage(text: string) {
  const cfg = getTelegramConfig();
  if (!cfg) return { ok: false, skipped: true as const, reason: "TELEGRAM_BOT_TOKEN/TELEGRAM_CHAT_ID belum diisi" };

  const url = `https://api.telegram.org/bot${cfg.token}/sendMessage`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: cfg.chatId,
      text,
      disable_web_page_preview: true,
    }),
    cache: "no-store",
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok) {
    return { ok: false, skipped: false as const, reason: data?.description || `Telegram HTTP ${res.status}` };
  }
  return { ok: true as const };
}

export function formatLeadMessage(lead: {
  id: string; name: string; contact: string; category: string; deadline?: string | null; budget?: string | null; detail: string;
}) {
  const lines = [
    "📩 LEAD BARU - Joki Fauget",
    "",
    `ID: ${lead.id}`,
    `Nama: ${lead.name}`,
    `Kontak: ${lead.contact}`,
    `Kategori: ${lead.category}`,
    `Deadline: ${lead.deadline || "-"}`,
    `Budget: ${lead.budget || "-"}`,
    "",
    "Detail:",
    lead.detail,
  ];
  return lines.join("\n");
}
