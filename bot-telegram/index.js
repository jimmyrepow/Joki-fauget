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
const INSTAGRAM_URL = "https://instagram.com/joki.tugas.pdg";

const DEFAULT_PROMO = [
  "Halo! 👋 Selamat datang di Joki Fauget.",
  "",
  "Butuh bantuan tugas, laporan, olah data, website, desain, atau editing multimedia? Ceritakan kebutuhan Anda, kami bantu arahkan dengan hasil rapi dan tepat waktu.",
  "",
  "✨ Bisa konsultasi dulu sebelum memesan. Klik tombol di bawah untuk mulai.",
  "",
  "Instagram: @joki.tugas.pdg",
].join("\n");

if (!TOKEN || !SUPABASE_URL || !SERVICE_KEY) {
  console.error("Tambahkan TELEGRAM_BOT_TOKEN, SUPABASE_URL, dan SUPABASE_SERVICE_ROLE_KEY ke .env");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const pendingReview = new Map();
const pendingAction = new Map();
const keyboardSent = new Set();
let running = true;
let botUsername = "";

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

async function getAdminChatIds() {
  const { data, error } = await supabase.from("BotAdmin").select("chatId");
  if (error) {
    console.error("getAdminChatIds error:", error.message);
    return ALLOWED_CHATS;
  }
  return Array.from(new Set([...ALLOWED_CHATS, ...(data || []).map((row) => String(row.chatId))]));
}

async function isAdmin(chatId) {
  const admins = await getAdminChatIds();
  return admins.includes(String(chatId));
}

async function send(chatId, text, extra = {}) {
  await telegram("sendMessage", {
    chat_id: chatId,
    text,
    disable_web_page_preview: true,
    ...extra,
  });
}

function escapeHtml(text) {
  return String(text ?? "").replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]);
}

async function getPromo() {
  const { data, error } = await supabase.from("BotPromo").select("*").eq("id", "default").maybeSingle();
  if (error) throw error;
  if (data) return data;
  const { data: created, error: createError } = await supabase
    .from("BotPromo")
    .upsert({ id: "default", message: DEFAULT_PROMO, ctaUrl: null, enabled: true }, { onConflict: "id" })
    .select()
    .single();
  if (createError) throw createError;
  return created;
}

async function registerSubscriber(chat) {
  await supabase.from("BotSubscriber").upsert(
    {
      chatId: String(chat.id),
      firstName: chat.first_name || null,
      username: chat.username || null,
      type: chat.type || "private",
      lastSeenAt: new Date().toISOString(),
    },
    { onConflict: "chatId" },
  );
}

function isTelegramSafeUrl(url) {
  if (!/^https?:\/\//i.test(url)) return false;
  try {
    const host = new URL(url).hostname;
    return !["localhost", "127.0.0.1", "0.0.0.0", "::1"].includes(host);
  } catch {
    return false;
  }
}

function promoButtonUrl(ctaUrl) {
  if (ctaUrl && isTelegramSafeUrl(ctaUrl)) return ctaUrl;
  if (SITE_URL.startsWith("https://") && isTelegramSafeUrl(SITE_URL)) return `${SITE_URL}/#konsultasi`;
  return INSTAGRAM_URL;
}

const REPLY_ADMIN = {
  keyboard: [
    [{ text: "📊 Menu" }, { text: "📢 Promosi" }, { text: "👥 Admin" }],
    [{ text: "📩 Lead" }, { text: "🔗 Review" }, { text: "🆔 Chat ID" }],
  ],
  resize_keyboard: true,
  is_persistent: true,
};
const REPLY_PUBLIC = {
  keyboard: [[{ text: "💬 Konsultasi" }, { text: "🆔 Chat ID" }]],
  resize_keyboard: true,
  is_persistent: true,
};

function siteUrlForTelegram(path = "") {
  if (SITE_URL.startsWith("https://") && isTelegramSafeUrl(SITE_URL)) return `${SITE_URL}${path}`;
  return null;
}

function publicPromoKeyboard(ctaUrl) {
  const rows = [
    [{ text: "💬 Konsultasi Sekarang", url: promoButtonUrl(ctaUrl) }],
    [{ text: "📍 Instagram @joki.tugas.pdg", url: INSTAGRAM_URL }, { text: "🆔 Chat ID Saya", callback_data: "c:chatid" }],
  ];
  return { inline_keyboard: rows };
}

function menuKeyboard() {
  return {
    inline_keyboard: [
      [{ text: "📢 Promosi", callback_data: "p:home" }, { text: "👥 Admin Bot", callback_data: "a:home" }],
      [{ text: "📩 Lead", callback_data: "l:home" }, { text: "🔗 Review", callback_data: "r:home" }, { text: "⭐ Testimoni", callback_data: "t:home" }],
      [{ text: "📝 Buat Request", callback_data: "act:request" }, { text: "🆔 Chat ID", callback_data: "c:chatid" }],
      ...(siteUrlForTelegram() ? [[{ text: "🌐 Buka Website", url: siteUrlForTelegram("/#konsultasi") }]] : []),
      [{ text: "❌ Tutup Menu", callback_data: "x:close" }],
    ],
  };
}

function promoMenuKeyboard(promo) {
  return {
    inline_keyboard: [
      [{ text: "👁 Pratinjau /start", callback_data: "p:preview" }],
      [{ text: "✏️ Ubah Teks", callback_data: "act:promo_text" }, { text: "🔗 Atur Tombol", callback_data: "act:promo_url" }],
      [{ text: promo.enabled ? "🔴 Nonaktifkan" : "🟢 Aktifkan", callback_data: promo.enabled ? "p:off" : "p:on" }],
      [{ text: "📤 Siarkan ke Subscriber", callback_data: "p:broadcast_confirm" }],
      [{ text: "◀️ Menu Utama", callback_data: "m:home" }],
    ],
  };
}

function backKeyboard(includeCancel = true) {
  const rows = [[{ text: "◀️ Menu Utama", callback_data: "m:home" }]];
  if (includeCancel) rows.push([{ text: "❌ Batal", callback_data: "x:cancel" }]);
  return { inline_keyboard: rows };
}

async function showScreen(chatId, messageId, text, keyboard) {
  if (messageId) {
    try {
      await telegram("editMessageText", {
        chat_id: chatId,
        message_id: messageId,
        text,
        disable_web_page_preview: true,
        reply_markup: keyboard,
      });
      return;
    } catch {
      await telegram("editMessageReplyMarkup", { chat_id: chatId, message_id: messageId }).catch(() => undefined);
    }
  }
  await send(chatId, text, { reply_markup: keyboard });
}

async function setReplyKeyboard(chatId, admin) {
  const key = `${chatId}:${admin ? "admin" : "public"}`;
  if (keyboardSent.has(key)) return;
  await telegram("sendMessage", {
    chat_id: chatId,
    text: admin ? "⌨️ Tombol cepat admin aktif. Pilih di bawah atau buka 📊 Menu." : "⌨️ Pilih tombol di bawah untuk mulai.",
    reply_markup: admin ? REPLY_ADMIN : REPLY_PUBLIC,
  }).then(() => keyboardSent.add(key)).catch(() => undefined);
}

async function sendPromo(chatId, promoOverride = null) {
  const promo = promoOverride || (await getPromo());
  const text = promo.enabled === false
    ? "Halo! 👋 Untuk konsultasi & pemesanan, silakan buka tautan di bawah."
    : promo.message;
  await send(chatId, text, { reply_markup: publicPromoKeyboard(promo.ctaUrl) });
}

async function handleStart(chatId, chat) {
  await registerSubscriber(chat);
  await sendPromo(chatId);
  await setReplyKeyboard(chatId, await isAdmin(chatId));
}

async function handleMenu(chatId, messageId = null) {
  await showScreen(
    chatId,
    messageId,
    "🛠 Menu Admin Joki Fauget\n\nPilih tombol di bawah, atau ketik perintah slash (/promosi, /leads, /reviews, /request, /testimoni).",
    menuKeyboard(),
  );
  await setReplyKeyboard(chatId, true);
}

async function handleChatId(chat, firstName, messageId = null) {
  await registerSubscriber(chat);
  const admin = await isAdmin(chat.id);
  await showScreen(
    chat.id,
    messageId,
    [
      `🆔 Chat ID Anda: ${chat.id}`,
      firstName ? `Nama: ${escapeHtml(firstName)}` : "",
      "",
      admin
        ? "Chat ID ini sudah terdaftar sebagai admin bot."
        : "Berikan chat ID ini ke admin bot, atau tekan tombol di bawah jika Anda admin yang ingin mendaftarkan diri.",
    ].filter(Boolean).join("\n"),
    admin ? backKeyboard(false) : { inline_keyboard: [[{ text: "🆔 Chat ID Saya", callback_data: "c:chatid" }]] },
  );
}

async function handleAdminList(chatId, messageId = null, notice = "") {
  const [admins, effective, subscribers] = await Promise.all([
    supabase.from("BotAdmin").select("chatId, label, createdAt").order("createdAt", { ascending: true }),
    getAdminChatIds(),
    supabase.from("BotSubscriber").select("chatId, firstName, username, type").order("lastSeenAt", { ascending: false }).limit(20),
  ]);
  const dbRows = admins.data || [];
  const lines = dbRows.map((a) => `• ${a.chatId} — ${escapeHtml(a.label || "Admin bot")}`);
  const candidates = (subscribers.data || []).filter(
    (s) => /^\d{5,20}$/.test(String(s.chatId)) && !effective.includes(String(s.chatId)),
  ).slice(0, 8);
  const subLines = candidates.map((s) => `• ${s.chatId} — ${escapeHtml(s.firstName || s.username || s.type)}`);

  const rows = [];
  for (const admin of dbRows.slice(0, 8)) {
    rows.push([{ text: `➖ ${String(admin.label || admin.chatId).slice(0, 30)}`, callback_data: `del:${admin.chatId}` }]);
  }
  for (const sub of candidates.slice(0, 6)) {
    rows.push([{ text: `➕ Tambah: ${String(sub.firstName || sub.username || sub.chatId).slice(0, 28)}`, callback_data: `add:${sub.chatId}` }]);
  }
  rows.push(
    [{ text: "⌨️ Tambah Manual", callback_data: "act:admin_add" }, { text: "⌨️ Hapus Manual", callback_data: "act:admin_remove" }],
    [{ text: "◀️ Menu Utama", callback_data: "m:home" }],
  );

  await showScreen(
    chatId,
    messageId,
    [
      notice,
      `👥 Admin efektif (${effective.length}): ${effective.join(", ")}`,
      "",
      `Tersimpan di DB (${lines.length}):`,
      ...(lines.length ? lines : ["(kosong)"]),
      "",
      `Chat terbaru yang bisa ditambah (${subLines.length}):`,
      ...(subLines.length ? subLines : ["(kosong) — minta calon admin kirim /chatid dulu"]),
    ].filter(Boolean).join("\n"),
    { inline_keyboard: rows },
  );
}

async function addAdminChat(chatId, rest, labelOverride = null) {
  const parts = String(rest || "").trim().split(/\s+/);
  const target = String(parts[0] || "").replace(/^@/, "");
  const label = labelOverride || parts.slice(1).join(" ").slice(0, 80) || null;
  if (!/^\d{5,20}$/.test(target)) {
    return { ok: false, notice: "⚠️ Chat ID harus 5–20 digit. Minta orang tersebut kirim /chatid ke bot." };
  }
  const payload = label ? { chatId: target, label } : { chatId: target };
  const { error } = await supabase.from("BotAdmin").upsert(payload, { onConflict: "chatId" });
  if (error) return { ok: false, notice: `Gagal menambah admin: ${error.message}` };
  await send(target, "✅ Anda sekarang admin bot Joki Fauget. Tekan 📊 Menu atau ketik /menu untuk mulai.").catch(() => undefined);
  return { ok: true, notice: `✅ Admin ${target} ditambahkan dan dikirimi notifikasi.` };
}

async function removeAdminChat(chatId) {
  const target = String(chatId || "").trim();
  if (!/^\d{5,20}$/.test(target)) return { ok: false, notice: "⚠️ Format hapus: /adminremove <chatId>" };
  const { error } = await supabase.from("BotAdmin").delete().eq("chatId", target);
  if (error) return { ok: false, notice: `Gagal menghapus admin: ${error.message}` };
  return { ok: true, notice: `✅ Admin ${target} dihapus dari database. (Jika tercantum di ADMIN_CHAT_IDS .env, tetap berlaku)` };
}

async function handleAdminAdd(chatId, rest) {
  const result = await addAdminChat(chatId, rest);
  await send(chatId, result.notice);
}

async function handleAdminRemove(chatId, rest) {
  const target = String(rest || "").trim().split(/\s+/)[0] || "";
  const result = await removeAdminChat(target);
  await send(chatId, result.notice);
}

async function handlePromosi(chatId, argsText, messageId = null) {
  const args = argsText.trim();
  const promo = await getPromo();

  if (!args) {
    await showScreen(
      chatId,
      messageId,
      [
        `📢 Promosi /start (${promo.enabled ? "AKTIF" : "NONAKTIF"})`,
        "",
        promo.message,
        "",
        `Tombol CTA: ${promo.ctaUrl || promoButtonUrl(promo.ctaUrl)}`,
        "",
        "Pilih tombol di bawah untuk mengubah promosi, atau ketik /promosi <teks>.",
      ].join("\n"),
      promoMenuKeyboard(promo),
    );
    return;
  }

  const lower = args.toLowerCase();
  if (lower === "on" || lower === "off") {
    const enabled = lower === "on";
    await supabase.from("BotPromo").upsert({ id: "default", enabled }, { onConflict: "id" });
    await send(chatId, `✅ Promosi /start ${enabled ? "diaktifkan" : "dinonaktifkan"}.`);
    return;
  }

  if (lower === "broadcast") {
    const { data: subscribers, error } = await supabase.from("BotSubscriber").select("chatId");
    if (error) return send(chatId, `Gagal memuat subscriber: ${error.message}`);
    let sent = 0;
    let failed = 0;
    for (const subscriber of subscribers || []) {
      try {
        await sendPromo(subscriber.chatId, promo);
        sent++;
      } catch {
        failed++;
      }
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    await send(chatId, `📤 Siaran selesai: ${sent} berhasil, ${failed} gagal dari ${(subscribers || []).length} chat.`);
    return;
  }

  if (lower.startsWith("url ")) {
    const raw = args.slice(4).trim();
    const ctaUrl = raw === "-" ? null : raw;
    if (ctaUrl && !isTelegramSafeUrl(ctaUrl)) {
      return send(chatId, "URL harus publik (http/https, bukan localhost). Ketik /promosi url - untuk reset.");
    }
    await supabase.from("BotPromo").upsert({ id: "default", ctaUrl }, { onConflict: "id" });
    await send(chatId, `✅ Tombol CTA diperbarui: ${ctaUrl || promoButtonUrl(null)}`);
    return;
  }

  if (args.length < 10 || args.length > 3000) {
    return send(chatId, "Pesan promosi harus 10–3000 karakter.");
  }
  await supabase.from("BotPromo").upsert({ id: "default", message: args }, { onConflict: "id" });
  await send(chatId, "✅ Pesan promosi /start diperbarui. Ketik /start untuk melihat tampilannya.");
}

async function leadsText(args) {
  const limit = Math.max(1, Math.min(20, Number(args[0]) || 5));
  const { data, error } = await supabase
    .from("Lead")
    .select("id, detail, status, createdAt")
    .order("createdAt", { ascending: false })
    .limit(limit);
  if (error) return `Gagal memuat lead: ${error.message}`;
  if (!data?.length) return "Belum ada lead.";

  const lines = data.map((lead, index) => {
    const date = new Date(lead.createdAt).toLocaleString("id-ID");
    const detail = lead.detail.length > 220 ? `${lead.detail.slice(0, 220)}...` : lead.detail;
    return `${index + 1}. [${lead.status}] ${date}\n${escapeHtml(detail)}`;
  });
  return `📩 ${data.length} lead terbaru:\n\n${lines.join("\n\n")}`;
}

async function testimonialsText(args) {
  const limit = Math.max(1, Math.min(20, Number(args[0]) || 5));
  const { data, error } = await supabase
    .from("Testimonial")
    .select("id, clientName, rating, content, published")
    .order("createdAt", { ascending: false })
    .limit(limit);
  if (error) return `Gagal memuat testimoni: ${error.message}`;
  if (!data?.length) return "Belum ada testimoni.";

  const lines = data.map((item, index) =>
    `${index + 1}. ${escapeHtml(item.clientName)} (${item.rating}/5, ${item.published ? "tayang" : "tersembunyi"})\n${escapeHtml(item.content.slice(0, 200))}`,
  );
  return `⭐ ${data.length} testimoni terbaru:\n\n${lines.join("\n\n")}`;
}

async function reviewsText() {
  const { data, error } = await supabase
    .from("ReviewRequest")
    .select("id, token, clientName, contact, channel, status, message")
    .order("createdAt", { ascending: false })
    .limit(20);
  if (error) return `Gagal memuat review: ${error.message}`;
  if (!data?.length) return "Belum ada permintaan review.";

  const lines = data.map((item, index) =>
    `${index + 1}. ${escapeHtml(item.clientName)} · ${item.channel} · ${item.status}\nTautan: ${siteUrlForTelegram(`/review/${item.token}`) || `${SITE_URL}/review/${item.token}`}\nID: ${item.id}`,
  );
  return `🔗 Permintaan review:\n\n${lines.join("\n\n")}`;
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
  await send(
    chatId,
    [
      `✅ Permintaan review untuk ${escapeHtml(clientName)} dibuat.`,
      `Tautan: ${SITE_URL}/review/${token}`,
      "",
      "Kirim tautan ini ke klien, atau balas pesan bot ini dengan foto + caption review untuk langsung menyimpannya.",
    ].join("\n"),
    { reply_markup: backKeyboard() },
  );
}

async function ensureBucket() {
  const { data: buckets, error: listError } = await supabase.storage.listBuckets();
  if (listError) throw listError;
  if (!buckets?.some((bucket) => bucket.name === BUCKET)) {
    const { error } = await supabase.storage.createBucket(BUCKET, { public: true });
    if (error && !/already exists|duplicate/i.test(error.message)) throw error;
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

async function handlePendingAction(chatId, text, action) {
  if (action.type === "promo_text") {
    if (text.length < 10 || text.length > 3000) {
      return send(chatId, "Pesan promosi harus 10–3000 karakter. Coba lagi atau tekan ❌ Batal.", { reply_markup: backKeyboard() });
    }
    await supabase.from("BotPromo").upsert({ id: "default", message: text }, { onConflict: "id" });
    return handlePromosi(chatId, "", null);
  }
  if (action.type === "promo_url") {
    const ctaUrl = text === "-" ? null : text;
    if (ctaUrl && !isTelegramSafeUrl(ctaUrl)) {
      return send(chatId, "URL harus publik (http/https, bukan localhost). Kirim '-' untuk reset, atau ❌ Batal.", { reply_markup: backKeyboard() });
    }
    await supabase.from("BotPromo").upsert({ id: "default", ctaUrl }, { onConflict: "id" });
    return handlePromosi(chatId, "", null);
  }
  if (action.type === "admin_add") {
    const result = await addAdminChat(chatId, text);
    return handleAdminList(chatId, null, result.notice);
  }
  if (action.type === "admin_remove") {
    const result = await removeAdminChat(text.split(/\s+/)[0]);
    return handleAdminList(chatId, null, result.notice);
  }
  if (action.type === "request") {
    return handleRequest(chatId, `/request ${text}`);
  }
}

async function handleCallback(cq) {
  const chatId = cq.message?.chat?.id;
  if (!chatId) return;
  const messageId = cq.message?.message_id;
  const data = String(cq.data || "");
  await telegram("answerCallbackQuery", { callback_query_id: cq.id }).catch(() => undefined);
  await registerSubscriber(cq.message.chat);

  if (data === "c:chatid") return handleChatId(cq.message.chat, cq.message.chat.first_name, messageId);
  const admin = await isAdmin(chatId);
  if (!admin) return;

  if (data === "x:close" || data === "x:cancel") {
    pendingAction.delete(String(chatId));
    if (data === "x:close") {
      return telegram("deleteMessage", { chat_id: chatId, message_id: messageId }).catch(() => undefined);
    }
    return showScreen(chatId, messageId, "✅ Dibatalkan.", { inline_keyboard: [[{ text: "◀️ Menu Utama", callback_data: "m:home" }]] });
  }

  if (data === "m:home") return handleMenu(chatId, messageId);
  if (data === "p:home") return handlePromosi(chatId, "", messageId);
  if (data === "p:preview") return sendPromo(chatId);
  if (data === "p:on" || data === "p:off") {
    const enabled = data === "p:on";
    await supabase.from("BotPromo").upsert({ id: "default", enabled }, { onConflict: "id" });
    return handlePromosi(chatId, "", null);
  }
  if (data === "p:broadcast_confirm") {
    const { count } = await supabase.from("BotSubscriber").select("*", { count: "exact", head: true });
    return showScreen(
      chatId,
      messageId,
      `📤 Kirim promo /start ke ${count ?? 0} subscriber?`,
      {
        inline_keyboard: [
          [{ text: "✅ Ya, Siarkan", callback_data: "p:broadcast" }, { text: "❌ Batal", callback_data: "p:home" }],
        ],
      },
    );
  }
  if (data === "p:broadcast") {
    const promo = await getPromo();
    const { data: subscribers, error } = await supabase.from("BotSubscriber").select("chatId");
    if (error) return send(chatId, `Gagal memuat subscriber: ${error.message}`);
    let sent = 0;
    let failed = 0;
    for (const subscriber of subscribers || []) {
      try {
        await sendPromo(subscriber.chatId, promo);
        sent++;
      } catch {
        failed++;
      }
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    return showScreen(
      chatId,
      messageId,
      `📤 Siaran selesai: ${sent} berhasil, ${failed} gagal dari ${(subscribers || []).length} chat.`,
      backKeyboard(false),
    );
  }

  if (data === "a:home") return handleAdminList(chatId, messageId);
  if (data.startsWith("add:")) {
    const target = data.slice(4);
    const { data: sub } = await supabase.from("BotSubscriber").select("firstName, username").eq("chatId", target).maybeSingle();
    const result = await addAdminChat(chatId, target, sub?.firstName || sub?.username || null);
    return handleAdminList(chatId, messageId, result.notice);
  }
  if (data.startsWith("del:")) {
    const result = await removeAdminChat(data.slice(4));
    return handleAdminList(chatId, messageId, result.notice);
  }

  if (data.startsWith("act:")) {
    const kind = data.slice(4);
    const prompts = {
      promo_text: "✏️ Kirim teks promosi baru (10–3000 karakter):",
      promo_url: "🔗 Kirim URL tombol CTA publik (http/https), atau '-' untuk reset:",
      admin_add: "➕ Kirim Chat ID admin baru beserta label opsional, contoh: 7798922950 Admin Utama",
      admin_remove: "➖ Kirim Chat ID admin yang ingin dihapus:",
      request: "📝 Kirim: Nama Klien | Kontak (WA/IG/Telegram)",
    };
    if (!prompts[kind]) return;
    pendingAction.set(String(chatId), { type: kind });
    return showScreen(chatId, messageId, prompts[kind], backKeyboard());
  }

  if (data === "l:home") {
    const args = ["5"];
    return send(chatId, await leadsText(args), { reply_markup: backKeyboard(false) });
  }
  if (data === "t:home") {
    const args = ["5"];
    return send(chatId, await testimonialsText(args), { reply_markup: backKeyboard(false) });
  }
  if (data === "r:home") {
    return send(chatId, await reviewsText(), { reply_markup: backKeyboard(false) });
  }
}

async function handleUpdate(update) {
  if (update.callback_query) return handleCallback(update.callback_query);
  const msg = update.message || update.edited_message;
  if (!msg || !msg.chat) return;
  const chatId = msg.chat.id;
  const text = String(msg.text || msg.caption || "").trim();

  if (text === "/start" || text.startsWith("/start ")) return handleStart(chatId, msg.chat);
  if (text === "/chatid" || text.startsWith("/chatid ")) return handleChatId(msg.chat, msg.chat.first_name);
  await registerSubscriber(msg.chat);

  const admin = await isAdmin(chatId);
  if (msg.photo?.length && admin) return handlePhotoReview(msg);
  if (!text) return;

  if (text === "/help" || text === "💬 Konsultasi" || !text.startsWith("/")) {
    if (!admin) {
      if (text === "🆔 Chat ID") return handleChatId(msg.chat, msg.chat.first_name);
      return sendPromo(chatId);
    }
    if (text === "📊 Menu" || text === "/menu" || text === "/admin") return handleMenu(chatId);
    if (text === "📢 Promosi") return handlePromosi(chatId, "");
    if (text === "👥 Admin" || text === "/admins" || text.startsWith("/admins ")) return handleAdminList(chatId);
    if (text === "📩 Lead") return send(chatId, await leadsText(["5"]), { reply_markup: backKeyboard(false) });
    if (text === "🔗 Review") return send(chatId, await reviewsText(), { reply_markup: backKeyboard(false) });
    if (text === "⭐ Testimoni") return send(chatId, await testimonialsText(["5"]), { reply_markup: backKeyboard(false) });
    if (text === "🆔 Chat ID") return handleChatId(msg.chat, msg.chat.first_name);
    if (text === "/batal") {
      pendingAction.delete(String(chatId));
      pendingReview.delete(String(chatId));
      return send(chatId, "✅ Dibatalkan.", { reply_markup: backKeyboard(false) });
    }
    const pending = pendingAction.get(String(chatId));
    if (pending) {
      pendingAction.delete(String(chatId));
      return handlePendingAction(chatId, text, pending);
    }
  }

  if (!admin) {
    return send(chatId, "Kirim /start untuk info layanan Joki Fauget, atau klik tombol di bawah.", {
      reply_markup: publicPromoKeyboard(null),
    });
  }

  if (text.startsWith("/adminadd")) return handleAdminAdd(chatId, text.slice(9));
  if (text.startsWith("/adminremove")) return handleAdminRemove(chatId, text.slice(12));
  if (text === "/promosi" || text.startsWith("/promosi ")) {
    return handlePromosi(chatId, text.replace(/^\/promosi\s*/i, ""));
  }
  if (text.startsWith("/leads")) return send(chatId, await leadsText(text.slice(6).trim().split(/\s+/).filter(Boolean)), { reply_markup: backKeyboard(false) });
  if (text.startsWith("/reviews")) return send(chatId, await reviewsText(), { reply_markup: backKeyboard(false) });
  if (text.startsWith("/request")) return handleRequest(chatId, text);
  if (text.startsWith("/testimoni")) return send(chatId, await testimonialsText(text.slice(10).trim().split(/\s+/).filter(Boolean)), { reply_markup: backKeyboard(false) });
  await send(chatId, "Perintah tidak dikenal. Tekan 📊 Menu atau ketik /menu.", { reply_markup: backKeyboard(false) });
}

async function startupPing() {
  const admins = await getAdminChatIds();
  if (admins.length === 0) {
    console.warn("ADMIN_CHAT_IDS/TELEGRAM_CHAT_ID & BotAdmin kosong: perintah admin dinonaktifkan, /start tetap publik.");
    return;
  }
  const promo = await getPromo();
  const { count } = await supabase.from("BotSubscriber").select("*", { count: "exact", head: true });
  const text = [
    `🤖 Bot @${botUsername} aktif.`,
    `Promosi /start: ${promo.enabled ? "AKTIF" : "NONAKTIF"}`,
    `Admin: ${admins.length} chat · Subscriber: ${count ?? 0} chat`,
    "Tekan 📊 Menu atau ketik /menu untuk membuka panel tombol bot.",
  ].join("\n");
  await Promise.all(
    admins.map(async (chatId) => {
      await send(chatId, text, {
        reply_markup: { inline_keyboard: [[{ text: "📊 Buka Menu Bot", callback_data: "m:home" }]] },
      }).catch(() => undefined);
      await setReplyKeyboard(chatId, true);
    }),
  );
}

async function main() {
  const me = await telegram("getMe");
  botUsername = me.username;
  await getPromo();
  console.log(`Bot aktif: @${botUsername} (admin chat: ${(await getAdminChatIds()).join(", ") || "belum diatur"})`);
  await startupPing();

  let offset = 0;
  while (running) {
    try {
      const updates = await telegram("getUpdates", {
        offset,
        timeout: 30,
        allowed_updates: ["message", "edited_message", "channel_post", "callback_query"],
      });
      for (const update of updates) {
        offset = Math.max(offset, update.update_id + 1);
        try {
          await handleUpdate(update);
        } catch (error) {
          console.error("Handle error:", error.message);
        }
      }
    } catch (error) {
      if (!running) break;
      console.error("Polling error:", error.message);
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
}

process.on("SIGINT", () => { running = false; });
process.on("SIGTERM", () => { running = false; });

module.exports = {
  menuKeyboard,
  promoMenuKeyboard,
  publicPromoKeyboard,
  REPLY_ADMIN,
  REPLY_PUBLIC,
  handleCallback,
  handleUpdate,
};

if (require.main === module) {
  main().catch((error) => {
    console.error("Fatal:", error.message);
    process.exit(1);
  });
}
