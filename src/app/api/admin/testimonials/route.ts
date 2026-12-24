import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth/session";
import { jsonError, jsonOk, readJson, str } from "@/lib/http/json";
import { validateTestimonialInput } from "@/lib/validation/admin";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await getAdminSession())) return jsonError("Belum login.", 401);
  const testimonials = await prisma.testimonial.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return jsonOk({ ok: true, testimonials });
}

export async function POST(req: Request) {
  if (!(await getAdminSession())) return jsonError("Belum login.", 401);
  const body = await readJson(req);
  if (!body) return jsonError("Data tidak valid.", 400);
  const validation = validateTestimonialInput(body);
  if (!validation.ok) return jsonError(validation.error, 400);

  const testimonial = await prisma.testimonial.create({ data: validation.data });
  return jsonOk({ ok: true, testimonial }, 201);
}

export async function PATCH(req: Request) {
  if (!(await getAdminSession())) return jsonError("Belum login.", 401);
  const body = await readJson(req);
  const id = str(body?.id, 64);
  if (!id || !body) return jsonError("ID tidak valid.", 400);

  const data: Prisma.TestimonialUpdateInput = {};
  const validation = validateTestimonialInput(body);
  if (validation.ok) Object.assign(data, validation.data);
  if (typeof body.published === "boolean") data.published = body.published;
  if (!Object.keys(data).length) return jsonError("Tidak ada perubahan.", 400);

  const testimonial = await prisma.testimonial.update({ where: { id }, data });
  return jsonOk({ ok: true, testimonial });
}

export async function DELETE(req: Request) {
  if (!(await getAdminSession())) return jsonError("Belum login.", 401);
  const body = await readJson(req);
  const id = str(body?.id, 64);
  if (!id) return jsonError("ID tidak valid.", 400);

  await prisma.testimonial.delete({ where: { id } });
  return jsonOk({ ok: true });
}
