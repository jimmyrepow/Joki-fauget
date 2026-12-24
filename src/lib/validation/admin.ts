export function validateTestimonialInput(raw: Record<string, unknown>) {
  const clientName = String(raw.clientName ?? "").trim().slice(0, 100);
  const role = String(raw.role ?? "").trim().slice(0, 100) || null;
  const content = String(raw.content ?? "").trim().slice(0, 2000);
  const rating = Number(raw.rating ?? 5);
  const photoUrl = String(raw.photoUrl ?? "").trim().slice(0, 1000) || null;
  const published = raw.published !== false;

  if (clientName.length < 2) return { ok: false as const, error: "Nama klien minimal 2 karakter." };
  if (content.length < 10) return { ok: false as const, error: "Isi testimoni minimal 10 karakter." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { ok: false as const, error: "Rating harus 1 sampai 5." };
  }
  if (photoUrl && !/^https?:\/\//i.test(photoUrl)) {
    return { ok: false as const, error: "URL foto tidak valid." };
  }

  return {
    ok: true as const,
    data: { clientName, role, content, rating, photoUrl, published },
  };
}

export function validateReviewInput(raw: Record<string, unknown>) {
  const clientName = String(raw.clientName ?? "").trim().slice(0, 100);
  const contact = String(raw.contact ?? "").trim().slice(0, 120);
  const channel = String(raw.channel ?? "whatsapp").trim().toLowerCase();
  const message = String(raw.message ?? "").trim().slice(0, 2000) || "Halo! Boleh minta review singkat untuk layanan kami?";

  if (clientName.length < 2) return { ok: false as const, error: "Nama klien minimal 2 karakter." };
  if (contact.length < 3) return { ok: false as const, error: "Kontak wajib diisi." };
  if (!["whatsapp", "instagram", "telegram", "email", "lainnya"].includes(channel)) {
    return { ok: false as const, error: "Kanal tidak valid." };
  }

  return { ok: true as const, data: { clientName, contact, channel, message } };
}

export function validatePortfolioInput(raw: Record<string, unknown>) {
  const title = String(raw.title ?? "").trim().slice(0, 120);
  const slug = String(raw.slug ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120) || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const category = String(raw.category ?? "web").trim().toLowerCase();
  const description = String(raw.description ?? "").trim().slice(0, 2000);
  const image = String(raw.image ?? "").trim().slice(0, 1000) || null;
  const featured = raw.featured === true;
  const active = raw.active !== false;
  const points = Array.isArray(raw.points)
    ? raw.points.map((p) => String(p ?? "").trim().slice(0, 200)).filter(Boolean).slice(0, 12)
    : String(raw.points ?? "")
        .split("\n")
        .map((p) => p.trim().slice(0, 200))
        .filter(Boolean)
        .slice(0, 12);

  if (title.length < 3) return { ok: false as const, error: "Judul minimal 3 karakter." };
  if (!slug) return { ok: false as const, error: "Slug tidak valid." };
  if (!["akademik", "web", "data", "desain", "multimedia"].includes(category)) {
    return { ok: false as const, error: "Kategori tidak valid." };
  }
  if (description.length < 10) return { ok: false as const, error: "Deskripsi minimal 10 karakter." };
  if (image && !/^(\/|https?:\/\/)/i.test(image)) {
    return { ok: false as const, error: "URL gambar tidak valid." };
  }

  return { ok: true as const, data: { title, slug, category, description, image, featured, active, points } };
}

export function validateBotPromoInput(raw: Record<string, unknown>) {
  const message = String(raw.message ?? "").trim().slice(0, 3000);
  const ctaUrl = String(raw.ctaUrl ?? "").trim().slice(0, 500);
  const enabled = raw.enabled !== false;

  if (message.length < 10) return { ok: false as const, error: "Pesan promosi minimal 10 karakter." };
  if (ctaUrl) {
    if (!/^https?:\/\//i.test(ctaUrl)) {
      return { ok: false as const, error: "URL tombol harus diawali http:// atau https://." };
    }
    try {
      const host = new URL(ctaUrl).hostname;
      if (["localhost", "127.0.0.1", "0.0.0.0", "::1"].includes(host)) {
        return { ok: false as const, error: "URL localhost tidak bisa dipakai tombol Telegram. Gunakan domain publik atau Instagram." };
      }
    } catch {
      return { ok: false as const, error: "URL tombol tidak valid." };
    }
  }
  return { ok: true as const, data: { message, ctaUrl: ctaUrl || null, enabled } };
}
