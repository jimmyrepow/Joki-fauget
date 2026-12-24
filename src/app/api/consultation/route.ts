import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendTelegramMessage, formatLeadMessage } from "@/lib/telegram";

export const dynamic = "force-dynamic";

function clean(v: unknown, max = 500) {
  return String(v ?? "").trim().slice(0, max);
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const name = clean(body.name, 100);
    const contact = clean(body.contact, 120);
    const category = clean(body.category, 80) || "Umum";
    const deadline = clean(body.deadline, 120);
    const budget = clean(body.budget, 120);
    const detail = clean(body.detail, 4000);

    if (!name) return NextResponse.json({ ok: false, error: "Nama wajib diisi." }, { status: 400 });
    if (!contact) return NextResponse.json({ ok: false, error: "Kontak wajib diisi." }, { status: 400 });
    if (detail.length < 10) return NextResponse.json({ ok: false, error: "Detail kebutuhan minimal 10 karakter." }, { status: 400 });

    const lead = await prisma.lead.create({
      data: {
        name,
        contact,
        category,
        deadline: deadline || null,
        budget: budget || null,
        detail,
        source: "website",
      },
      select: { id: true, createdAt: true, name: true, contact: true, category: true, deadline: true, budget: true, detail: true },
    });

    // Kirim notifikasi Telegram (non-blocking untuk user; error dicatat)
    let telegram: { sent: boolean; skipped?: boolean } = { sent: false };
    try {
      const tg = await sendTelegramMessage(formatLeadMessage(lead));
      telegram = { sent: tg.ok, skipped: (tg as any).skipped };
      if (!tg.ok && !(tg as any).skipped) console.error("Telegram notify failed:", (tg as any).reason);
    } catch (tgErr) {
      console.error("Telegram notify exception:", tgErr);
    }

    return NextResponse.json({ ok: true, id: lead.id, telegram });
  } catch (e) {
    console.error("consultation POST error", e);
    return NextResponse.json({ ok: false, error: "Gagal menyimpan. Coba lagi atau hubungi via Instagram." }, { status: 500 });
  }
}
