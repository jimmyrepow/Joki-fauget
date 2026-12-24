import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth/session";
import { getAdminChatIds } from "@/lib/auth/telegram-admins";
import { handleApiError, jsonError, jsonOk, readJson, str } from "@/lib/http/json";
import { sendTelegramMessage } from "@/lib/services/telegram";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (!(await getAdminSession())) return jsonError("Belum login.", 401);
    const [admins, effective] = await Promise.all([
      prisma.botAdmin.findMany({ orderBy: { createdAt: "asc" } }),
      getAdminChatIds(),
    ]);
    return jsonOk({ ok: true, admins, effective });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: Request) {
  try {
    if (!(await getAdminSession())) return jsonError("Belum login.", 401);
    const body = await readJson(req);
    if (!body) return jsonError("Data tidak valid.", 400);
    const chatId = str(body.chatId, 30).replace(/^@/, "");
    const label = str(body.label, 80) || null;
    if (!/^\d{5,20}$/.test(chatId)) {
      return jsonError("Chat ID harus berupa angka 5–20 digit. Minta chat mengirim /chatid ke bot.", 400);
    }

    const admin = await prisma.botAdmin.upsert({
      where: { chatId },
      update: { label: label || undefined },
      create: { chatId, label },
    });
    await sendTelegramMessage(
      "✅ Anda ditambahkan sebagai admin bot Joki Fauget. Ketik /menu untuk melihat perintah admin.",
      chatId,
    ).catch(() => undefined);
    return jsonOk({ ok: true, admin, effective: await getAdminChatIds() }, 201);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(req: Request) {
  try {
    if (!(await getAdminSession())) return jsonError("Belum login.", 401);
    const body = await readJson(req);
    const chatId = str(body?.chatId, 30);
    if (!chatId) return jsonError("Chat ID wajib diisi.", 400);
    await prisma.botAdmin.delete({ where: { chatId } });
    return jsonOk({ ok: true, effective: await getAdminChatIds() });
  } catch (error) {
    return handleApiError(error);
  }
}
