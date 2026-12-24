import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth/session";
import { handleApiError, jsonError, jsonOk, readJson, str } from "@/lib/http/json";
import { validateBotPromoInput } from "@/lib/validation/admin";
import {
  broadcastPromo,
  getBotSettings,
  getOrCreatePromo,
  sendPromoToChat,
} from "@/lib/services/bot";

export const dynamic = "force-dynamic";

const adminChatIds = () =>
  (process.env.ADMIN_CHAT_IDS || process.env.TELEGRAM_CHAT_ID || "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);

export async function GET() {
  try {
    if (!(await getAdminSession())) return jsonError("Belum login.", 401);
    return jsonOk({ ok: true, ...(await getBotSettings()) });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(req: Request) {
  try {
    if (!(await getAdminSession())) return jsonError("Belum login.", 401);
    const body = await readJson(req);
    if (!body) return jsonError("Data tidak valid.", 400);
    const validation = validateBotPromoInput(body);
    if (!validation.ok) return jsonError(validation.error, 400);

    await prisma.botPromo.upsert({
      where: { id: "default" },
      update: validation.data,
      create: { id: "default", ...validation.data },
    });
    return jsonOk({ ok: true, ...(await getBotSettings()) });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: Request) {
  try {
    if (!(await getAdminSession())) return jsonError("Belum login.", 401);
    const body = await readJson(req);
    const action = str(body?.action, 30);
    if (action === "test") {
      const chats = adminChatIds();
      if (chats.length === 0) {
        return jsonError("TELEGRAM_CHAT_ID / ADMIN_CHAT_IDS belum diisi.", 400);
      }
      const promo = await getOrCreatePromo();
      const results = await Promise.all(chats.map((chatId) => sendPromoToChat(chatId, promo.message, promo.ctaUrl)));
      return jsonOk({ ok: true, sent: results.filter((r) => r.ok).length, total: chats.length });
    }
    if (action === "broadcast") {
      const result = await broadcastPromo();
      return jsonOk({ ok: true, ...result });
    }
    return jsonError("Aksi tidak dikenal.", 400);
  } catch (error) {
    return handleApiError(error);
  }
}
