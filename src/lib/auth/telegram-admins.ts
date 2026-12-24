import { prisma } from "@/lib/prisma";

export async function getAdminChatIds(): Promise<string[]> {
  const fromEnv = (process.env.ADMIN_CHAT_IDS || process.env.TELEGRAM_CHAT_ID || "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  try {
    const rows = await prisma.botAdmin.findMany({ select: { chatId: true } });
    return Array.from(new Set([...fromEnv, ...rows.map((row) => row.chatId)]));
  } catch {
    return fromEnv;
  }
}
