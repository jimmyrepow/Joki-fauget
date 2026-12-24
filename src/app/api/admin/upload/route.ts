import { getAdminSession } from "@/lib/auth/session";
import { jsonError, jsonOk } from "@/lib/http/json";
import { uploadImage } from "@/lib/services/storage";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const admin = await getAdminSession();
  if (!admin) return jsonError("Belum login.", 401);

  try {
    const form = await req.formData();
    const file = form.get("file");
    const folder = String(form.get("folder") ?? "general");
    if (!(file instanceof File)) return jsonError("File gambar wajib diunggah.", 400);
    const url = await uploadImage(file, folder);
    return jsonOk({ ok: true, url });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Gagal mengunggah gambar.", 400);
  }
}
