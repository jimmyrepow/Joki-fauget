import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth/session";
import { jsonError, jsonOk, readJson, str } from "@/lib/http/json";

export const dynamic = "force-dynamic";

const statuses = new Set(["NEW", "CONTACTED", "IN_PROGRESS", "DONE", "CANCELLED"]);

export async function GET() {
  if (!(await getAdminSession())) return jsonError("Belum login.", 401);
  const leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return jsonOk({ ok: true, leads });
}

export async function PATCH(req: Request) {
  if (!(await getAdminSession())) return jsonError("Belum login.", 401);
  const body = await readJson(req);
  const id = str(body?.id, 64);
  const status = str(body?.status, 30);
  if (!id || !statuses.has(status)) return jsonError("Status tidak valid.", 400);

  const lead = await prisma.lead.update({
    where: { id },
    data: { status: status as "NEW" | "CONTACTED" | "IN_PROGRESS" | "DONE" | "CANCELLED" },
  });
  return jsonOk({ ok: true, lead });
}

export async function DELETE(req: Request) {
  if (!(await getAdminSession())) return jsonError("Belum login.", 401);
  const body = await readJson(req);
  const id = str(body?.id, 64);
  if (!id) return jsonError("ID tidak valid.", 400);

  await prisma.lead.delete({ where: { id } });
  return jsonOk({ ok: true });
}
