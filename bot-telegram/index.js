require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });
require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const { randomBytes } = require("node:crypto");
const { createClient } = require("@supabase/supabase-js");

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
const SITE_URL = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const ALLOWED_CHATS = (process.env.ADMIN_CHAT_IDS || CHAT_ID || "")
  .split(",")
  .map((id) => id.trim())
  .filter(Boolean);
const BUCKET = "uploads";

if (!TOKEN || !SUPABASE_URL || !SERVICE_KEY) {
  console.error("Tambahkan TELEGRAM_BOT_TOKEN, SUPABASE_URL, dan SUPABASE_SERVICE_ROLE_KEY ke .env");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const pendingReview = new Map();

async function telegram(method, payload = {}) {
  const response = await fetch(`https://api.telegram.org/bot${TOKEN}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.ok) {
    throw new Error(data.description || `Telegram HTTP ${response.status}`);
  }
  return data.result;
}

function isAdmin(chatId) {
  if (ALLOWED_CHATS.length === 0) {
    console.warn("TELEGRAM_CHAT_ID/ADMIN_CHAT_IDS belum diisi; perintah ditolak.");
    return false;
  }
  return ALLOWED_CHATS.includes(String(chatId));
}

async function send(chatId, text) {
  await telegram("sendMessage", {
    chat_id: chatId,
    text,
    disable_web_page_preview: true,
  });
}

function escapeHtml(text) {
  return String(text ?? "").replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]);
}

async function handleStart(chatId) {
  await send(
    chatId,
    [
      "🤖 Bot Joki Fauget siap.",
      "",
      "Perintah:",
      "/leads [n] — lihat lead terbaru",
      "/reviews — daftar permintaan review + tautan",
      "/request Nama | Kontak — buat permintaan review baru",
      "/testimoni [n] — lihat testimoni terbaru",
      "/batal — batalkan pengiriman foto review",
      "",
      "Untuk mengirim review + foto: ketik /request dulu, lalu balas pesan tersebut dengan foto dan caption review.",
    ].join("\n"),
  );
}

async function handleLeads(chatId, args) {
  const limit = Math.max(1, Math.min(20, Number(args[0]) || 5));
  const { data, error } = await supabase
    .from("Lead")
    .select("id, detail, status, createdAt")
    .order("createdAt", { ascending: false })
    .limit(limit);
  if (error) return send(chatId, `Gagal memuat lead: ${error.message}`);
  if (!data?.length) return send(chatId, "Belum ada lead.");

  const lines = data.map((lead, index) => {
    const date = new Date(lead.createdAt).toLocaleString("id-ID");
    const detail = lead.detail.length > 220 ? `${lead.detail.slice(0, 220)}...` : lead.detail;
    return `${index + 1}. [${lead.status}] ${date}\n${escapeHtml(detail)}`;
  });
  await send(chatId, `📩 ${data.length} lead terbaru:\n\n${lines.join("\n\n")}`);
}

async function handleTestimonials(chatId, args) {
  const limit = Math.max(1, Math.min(20, Number(args[0]) || 5));
  const { data, error } = await supabase
    .from("Testimonial")
    .select("id, clientName, rating, content, published")
    .order("createdAt", { ascending: false })
    .limit(limit);
  if (error) return send(chatId, `Gagal memuat testimoni: ${error.message}`);
  if (!data?.length) return send(chatId, "Belum ada testimoni.");

  const lines = data.map((item, index) =>
    `${index + 1}. ${escapeHtml(item.clientName)} (${item.rating}/5, ${item.published ? "tayang" : "tersembunyi"})\n${escapeHtml(item.content.slice(0, 200))}`,
  );
  await send(chatId, `⭐ ${data.length} testimoni terbaru:\n\n${lines.join("\n\n")}`);
}

async function handleReviews(chatId) {
  const { data, error } = await supabase
    .from("ReviewRequest")
    .select("id, token, clientName, contact, channel, status, message")
    .order("createdAt", { ascending: false })
    .limit(20);
  if (error) return send(chatId, `Gagal memuat review: ${error.message}`);
  if (!data?.length) return send(chatId, "Belum ada permintaan review.");

  const lines = data.map(
    (item, index) =>
      `${index + 1}. ${escapeHtml(item.clientName)} · ${item.channel} · ${item.status}\nTautan: ${SITE_URL}/review/${item.token}\nID: ${item.id}`,
  );
  await send(chatId, `🔗 Permintaan review:\n\n${lines.join("\n\n")}`);
}

async function handleRequest(chatId, text) {
  const rest = text.replace(/^\/request\s*/i, "").trim();
  const [rawName, ...contactParts] = rest.split("|");
  const clientName = (rawName || "").trim();
  const contact = contactParts.join("|").trim();

  if (!clientName || !contact) {
    return send(chatId, "Format: /request Nama Klien | Kontak (WA/IG/Telegram)");
  }

  const token = randomBytes(16).toString("hex");
  const message = `Halo ${clientName}! Boleh minta review singkat untuk layanan Joki Fauget? Terima kasih 🙏`;
  const { data, error } = await supabase
    .from("ReviewRequest")
    .insert({ token, clientName, contact, channel: "telegram", message, status: "SENT", sentAt: new Date().toISOString() })
    .select()
    .single();
  if (error) return send(chatId, `Gagal membuat permintaan review: ${error.message}`);

  pendingReview.set(String(chatId), data.id);
  const link = `${SITE_URL}/review/${token}`;
  await send(
    chatId,
    [
      `✅ Permintaan review untuk ${escapeHtml(clientName)} dibuat.`,
      `Tautan: ${link}`,
      "",
      "Kirim tautan ini ke klien, atau balas pesan bot ini dengan foto + caption review untuk langsung menyimpannya.",
    ].join("\n"),
  );
}

async function ensureBucket() {
  const { data: buckets, error: listError } = await supabase.storage.listBuckets();
  if (listError) throw listError;
  if (!buckets?.some((bucket) => bucket.name === BUCKET)) {
    const { error } = await supabase.storage.createBucket(BUCKET, { public: true });
    if (error) throw error;
  }
}

async function handlePhotoReview(msg) {
  const chatId = msg.chat.id;
  const reviewId = pendingReview.get(String(chatId));
  if (!reviewId) return;

  const caption = String(msg.caption || "").trim();
  if (caption.length < 10) {
    return send(chatId, "Caption review minimal 10 karakter. Kirim ulang foto dengan caption berisi review.");
  }

  const { data: request, error: requestError } = await supabase
    .from("ReviewRequest")
    .select("id, clientName, status")
    .eq("id", reviewId)
    .single();
  if (requestError || !request) {
    pendingReview.delete(String(chatId));
    return send(chatId, "Permintaan review tidak ditemukan.");
  }
  if (request.status === "REPLIED") {
    pendingReview.delete(String(chatId));
    return send(chatId, "Review untuk permintaan ini sudah diterima.");
  }

  const fileId = msg.photo[msg.photo.length - 1].file_id;
  const fileInfo = await telegram("getFile", { file_id: fileId });
  const fileResponse = await fetch(`https://api.telegram.org/bot${TOKEN}/file/${fileInfo.file_path}`);
  if (!fileResponse.ok) return send(chatId, "Gagal mengunduh foto dari Telegram.");
  const buffer = Buffer.from(await fileResponse.arrayBuffer());

  await ensureBucket();
  const path = `telegram/${Date.now()}-${randomBytes(8).toString("hex")}.jpg`;
  const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, buffer, {
    contentType: "image/jpeg",
    upsert: false,
  });
  if (uploadError) return send(chatId, `Gagal mengunggah foto: ${uploadError.message}`);
  const { data: publicUrl } = supabase.storage.from(BUCKET).getPublicUrl(path);

  const { error: insertError } = await supabase.from("Testimonial").insert({
    clientName: request.clientName,
    content: caption.slice(0, 2000),
    rating: 5,
    photoUrl: publicUrl.publicUrl,
    published: true,
    source: "telegram",
  });
  if (insertError) return send(chatId, `Gagal menyimpan testimoni: ${insertError.message}`);

  await supabase
    .from("ReviewRequest")
    .update({ status: "REPLIED", respondedAt: new Date().toISOString() })
    .eq("id", reviewId);
  pendingReview.delete(String(chatId));
  await send(chatId, "⭐ Testimoni + foto berhasil disimpan dan ditayangkan di website.");
}

async function handleUpdate(update) {
  const msg = update.message || update.edited_message;
  if (!msg || !msg.chat) return;
  const chatId = msg.chat.id;
  if (!isAdmin(chatId)) return;

  const text = String(msg.text || "").trim();
  if (msg.photo?.length) return handlePhotoReview(msg);
  if (!text) return;

  if (text === "/batal") {
    pendingReview.delete(String(chatId));
    return send(chatId, "Pengiriman foto review dibatalkan.");
  }
  if (text.startsWith("/start")) return handleStart(chatId);
  if (text.startsWith("/leads")) return handleLeads(chatId, text.slice(6).trim().split(/\s+/).filter(Boolean));
  if (text.startsWith("/reviews")) return handleReviews(chatId);
  if (text.startsWith("/request")) return handleRequest(chatId, text);
  if (text.startsWith("/testimoni")) return handleTestimonials(chatId, text.slice(10).trim().split(/\s+/).filter(Boolean));
  await send(chatId, "Perintah tidak dikenal. Ketik /start untuk daftar perintah.");
}

async function main() {
  const me = await telegram("getMe");
  console.log(`Bot aktif: @${me.username} (admin chat: ${ALLOWED_CHATS.join(", ") || "semua"})`);
  let offset = 0;

  while (true) {
    try {
      const updates = await telegram("getUpdates", { offset, timeout: 30, allowed_updates: ["message", "edited_message"] });
      for (const update of updates) {
        offset = Math.max(offset, update.update_id + 1);
        try {
          await handleUpdate(update);
        } catch (error) {
          console.error("Handle error:", error.message);
        }
      }
    } catch (error) {
      console.error("Polling error:", error.message);
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
}

main().catch((error) => {
  console.error("Fatal:", error.message);
  process.exit(1);
});
