import { getAdminSession } from "@/lib/auth/session";
import { jsonError, jsonOk } from "@/lib/http/json";

export const dynamic = "force-dynamic";

export async function GET() {
  const admin = await getAdminSession();
  if (!admin) return jsonError("Belum login.", 401);
  return jsonOk({ ok: true, admin });
}
