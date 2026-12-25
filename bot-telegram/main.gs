// ==========================================
// MAIN / WEBHOOK - Bot Telegram Joki Fauget (Apps Script)
// ==========================================

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({
    ok: true,
    name: "Joki Fauget Telegram Bot",
    mode: "apps-script-webhook"
  })).setMimeType(ContentService.MimeType.JSON);
}

function isValidSecret(e) {
  if (!CFG.WEBHOOK_SECRET) return true;
  var got = (e && e.parameter && e.parameter.secret) ? String(e.parameter.secret) : "";
  return got === CFG.WEBHOOK_SECRET;
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonOut({ ok: true, message: "empty" });
    }
    if (!isValidSecret(e)) {
      return jsonOut({ ok: false, error: "forbidden" });
    }
    var update = JSON.parse(e.postData.contents);
    handleUpdate(update);
    return jsonOut({ ok: true });
  } catch (err) {
    Logger.log("doPost error: " + err + "\n" + (err && err.stack));
    return jsonOut({ ok: true, error: String(err && err.message ? err.message : err) });
  }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// ---------- UI helpers ----------
function replyAdmin() {
  return {
    keyboard: [
      [{ text: "📋 Menu" }, { text: "📣 Promosi" }, { text: "📢 Siaran" }],
      [{ text: "👤 Admin" }, { text: "📩 Lead" }, { text: "📝 Review" }],
      [{ text: "⭐ Testimoni" }, { text: "🆔 Chat ID" }]
    ],
    resize_keyboard: true
  };
}
function replyPublic() {
  return { keyboard: [[{ text: "💬 Konsultasi" }, { text: "🆔 Chat ID" }]], resize_keyboard: true };
}
function ik(rows) { return { inline_keyboard: rows }; }
function backKeyboard(includeCancel) {
  var rows = [[{ text: "🏠 Menu Utama", callback_data: "m:home" }]];
  if (includeCancel) rows.push([{ text: "❌ Batal", callback_data: "x:cancel" }]);
  return ik(rows);
}

function publicPromoKeyboard(promo) {
  var ch = promoChannels(promo);
  var rows = [];
  rows.push([{ text: "💬 Chat WhatsApp Admin", url: whatsappLink(ch.whatsapp) }]);
  rows.push([{ text: "📷 Instagram " + instagramHandleFromUrl(ch.instagramUrl), url: ch.instagramUrl }]);
  rows.push([{ text: "🆔 Chat ID Saya", callback_data: "c:chatid" }]);
  if (ch.ctaUrl) rows.push([{ text: "🔗 Buka Link", url: ch.ctaUrl }]);
  return ik(rows);
}

function menuKeyboard() {
  var rows = [
    [{ text: "📣 Promosi", callback_data: "p:home" }, { text: "📢 Broadcast", callback_data: "b:home" }],
    [{ text: "👤 Admin Bot", callback_data: "a:home" }, { text: "🧵 Topik", callback_data: "top:home" }],
    [{ text: "📩 Lead", callback_data: "l:home" }, { text: "📝 Review", callback_data: "r:home" }, { text: "⭐ Testimoni", callback_data: "t:home" }],
    [{ text: "📝 Buat Request", callback_data: "act:request" }, { text: "🆔 Chat ID", callback_data: "c:chatid" }]
  ];
  var web = siteUrlForTelegram("/#konsultasi");
  if (web) rows.push([{ text: "🌐 Buka Website", url: web }]);
  rows.push([{ text: "❌ Tutup Menu", callback_data: "x:close" }]);
  return ik(rows);
}

function promoMenuKeyboard(promo) {
  return ik([
    [{ text: "👁 Pratinjau /start", callback_data: "p:preview" }],
    [{ text: "✏️ Ubah Teks", callback_data: "act:promo_text" }, { text: "🔗 Atur Tombol CTA", callback_data: "act:promo_url" }],
    [{ text: "📱 Atur WhatsApp", callback_data: "act:promo_wa" }, { text: "📷 Atur Instagram", callback_data: "act:promo_ig" }],
    [{ text: promo.enabled ? "🔕 Nonaktifkan" : "🔔 Aktifkan", callback_data: promo.enabled ? "p:off" : "p:on" }],
    [{ text: "📤 Siarkan Promo /start", callback_data: "p:broadcast_confirm" }],
    [{ text: "🏠 Menu Utama", callback_data: "m:home" }]
  ]);
}

var SCOPE_LABELS = {
  all: "Semua chat, grup & topik",
  private: "Hanya chat privat (DM)",
  groups: "Hanya grup biasa",
  topics: "Hanya topik grup",
  chat: "Satu chat/group",
  topic: "Satu topik tertentu"
};

// ---------- Update router ----------
function handleUpdate(update) {
  if (!update) return;

  if (update.callback_query) {
    handleCallback(update.callback_query);
    return;
  }

  if (update.my_chat_member) {
    var member = update.my_chat_member;
    var mchat = member.chat;
    if (!mchat || !mchat.id) return;
    var status = member.new_chat_member && member.new_chat_member.status;
    var oldStatus = member.old_chat_member && member.old_chat_member.status;
    var mctx = makeContext(mchat, member.from, null);
    if (["member", "administrator", "creator"].indexOf(status) !== -1) {
      try { registerSubscriber(mctx); } catch (e) { Logger.log("my_chat_member register: " + e); }
      var newlyAdded = !oldStatus || ["left", "kicked"].indexOf(oldStatus) !== -1;
      if (newlyAdded && (mchat.type === "group" || mchat.type === "supergroup")) {
        var promo = getPromo();
        send(mctx, [
          "👋 Bot Joki Fauget aktif di grup ini.",
          "Kirim /start atau /chatid di tiap topik agar topik tercatat sebagai target siaran.",
          "Admin bisa buka panel lewat /menu lalu pilih 🧵 Topik."
        ].join("\n"), { reply_markup: publicPromoKeyboard(promo) });
      }
    } else if (["left", "kicked"].indexOf(status) !== -1) {
      removeSubscriberChat(mchat.id);
    }
    return;
  }

  var msg = update.message || update.edited_message || update.channel_post;
  if (!msg || !msg.chat) return;
  var ctx = makeContext(msg.chat, msg.from, msg.message_thread_id);
  var text = String(msg.text || msg.caption || "").trim();

  // /start & /chatid publik (tetap didaftarkan juga agar bisa broadcast)
  if (text === "/start" || text.indexOf("/start ") === 0) { registerSubscriber(ctx); handleStart(ctx); return; }
  if (text === "/chatid" || text.indexOf("/chatid ") === 0) { registerSubscriber(ctx); handleChatId(ctx); return; }

  try { registerSubscriber(ctx); } catch (e) { Logger.log("registerSubscriber: " + e); }

  var admin = isAdmin(ctx);
  var isPrivate = msg.chat && msg.chat.type === "private";

  if (msg.photo && msg.photo.length && admin) {
    if (handlePhotoReview(msg, ctx)) return;
  }
  if (!text) return;

  // tombol reply keyboard
  if (text === "💬 Konsultasi") { handleStart(ctx); return; }
  if (text === "🆔 Chat ID") { handleChatId(ctx); return; }

  var isMenuCommand = (text === "/help" || text === "/menu" || text === "/admin" || text === "/admins" ||
    text.indexOf("/admins ") === 0 || text === "/batal" || text.charAt(0) !== "/");
  if (isMenuCommand) {
    if (!admin) {
      if (isPrivate || text === "/help") { handleStart(ctx); return; }
      return;
    }
    if (text === "📋 Menu" || text === "/menu" || text === "/admin") { handleMenu(ctx, null); return; }
    if (text === "📣 Promosi") { handlePromosi(ctx, "", null); return; }
    if (text === "📢 Siaran") { handleBroadcastHome(ctx, null, ""); return; }
    if (text === "👤 Admin" || text === "/admins" || text.indexOf("/admins ") === 0) { handleAdminList(ctx, null, ""); return; }
    if (text === "🧵 Topik") { handleTopicsHome(ctx, null); return; }
    if (text === "📩 Lead") { handleLeads(ctx, ["5"]); return; }
    if (text === "📝 Review") { handleReviews(ctx); return; }
    if (text === "⭐ Testimoni") { handleTestimonials(ctx, ["5"]); return; }
    if (text === "/batal") { clearPendingAction(ctx.key); clearPendingReview(ctx.chatId); send(ctx, "✅ Dibatalkan.", { reply_markup: backKeyboard(false) }); return; }
    var handled = handlePendingAction(ctx, text);
    if (handled) return;
    if (!isPrivate && text.charAt(0) !== "/") return;
  }

  if (!admin) {
    if (!isPrivate) return;
    send(ctx, "Kirim /start untuk info layanan Joki Fauget, atau klik tombol di bawah.", { reply_markup: publicPromoKeyboard(getPromo()) });
    return;
  }

  if (text.indexOf("/adminadd") === 0) { handleAdminList(ctx, null, addAdminChat(text.slice(9)).notice); return; }
  if (text.indexOf("/adminremove") === 0) { handleAdminList(ctx, null, removeAdminChat(text.slice(12)).notice); return; }
  if (text === "/promosi" || text.indexOf("/promosi ") === 0) { handlePromosi(ctx, text.replace(/^\/promosi\s*/i, ""), null); return; }
  if (text === "/broadcast" || text.indexOf("/broadcast ") === 0) {
    var arg = text.slice(10).trim().split(/\s+/);
    if (arg[0] === "send" && arg[1]) {
      var tpl = getBroadcast(arg[1]);
      if (!tpl) { send(ctx, "Template broadcast tidak ditemukan."); return; }
      broadcastPromoNow(ctx, tpl, null); return;
    }
    handleBroadcastHome(ctx, null, ""); return;
  }
  if (text.indexOf("/leads") === 0) { handleLeads(ctx, text.slice(6).trim().split(/\s+/).filter(Boolean)); return; }
  if (text.indexOf("/reviews") === 0) { handleReviews(ctx); return; }
  if (text.indexOf("/request") === 0) { handleRequest(ctx, text); return; }
  if (text.indexOf("/testimoni") === 0) { handleTestimonials(ctx, text.slice(10).trim().split(/\s+/).filter(Boolean)); return; }
  if (text === "/help") { handleStart(ctx); return; }

  send(ctx, "Perintah tidak dikenal. Tekan 📋 Menu atau ketik /menu.", { reply_markup: backKeyboard(false) });
}

// ---------- Handlers ----------
function handleStart(ctx) {
  var promo = getPromo();
  send(ctx, (promo.enabled === false ? "Halo! 👋 Untuk konsultasi & pemesanan, silakan buka tautan di bawah." : promo.message), {
    reply_markup: publicPromoKeyboard(promo)
  });
  // set reply keyboard for private
  if (!ctx.chat || ctx.chat.type === "private") {
    tgSendMessage(ctx.chatId, "Pilih tombol di bawah untuk mulai.", { reply_markup: replyPublic() });
  }
}

function handleMenu(ctx, messageId) {
  showScreen(ctx, messageId,
    "📋 Menu Admin Bot Joki Fauget\n\nPilih aksi di bawah. Balasan akan mengikuti chat/topik ini.",
    menuKeyboard());
}

function handleChatId(ctx, messageId) {
  var admin = isAdmin(ctx);
  var topicLine = ctx.isTopic ? "🧵 Topic ID: " + ctx.threadId : "🧵 Topic: (bukan topik / chat biasa)";
  var lines = [
    "🆔 Chat ID: " + ctx.chatId,
    ctx.chat && ctx.chat.title ? "👥 Group: " + ctx.chat.title : "",
    topicLine,
    ctx.from && ctx.from.username ? "🔖 Username: @" + ctx.from.username : "",
    "",
    admin ? "✅ Akun ini terdaftar sebagai admin bot." : "Berikan Chat ID / Topic ID ini ke admin untuk pengaturan broadcast."
  ].filter(Boolean);
  var kb = admin ? backKeyboard(false) : ik([[{ text: "🆔 Chat ID Saya", callback_data: "c:chatid" }]]);
  showScreen(ctx, messageId, lines.join("\n"), kb);
}

function handleAdminList(ctx, messageId, notice) {
  var dbRows = listAdmins();
  var effective = getAdminChatIds();
  var subs = listSubscribers(40);
  var lines = dbRows.map(function (a) {
    return "• " + (a.chatId || "(belum terhubung)") + (a.username ? " (@" + a.username + ")" : "") + " — " + (a.label || "Admin bot");
  });
  var candidates = subs.filter(function (s) {
    return /^\d{5,20}$/.test(String(s.chatId)) && effective.indexOf(String(s.chatId)) === -1 && s.username;
  }).slice(0, 8);
  var subLines = candidates.map(function (s) { return "• @" + s.username + " (" + s.chatId + ")"; });

  var rows = [];
  dbRows.slice(0, 8).forEach(function (admin) {
    var name = String(admin.username ? "@" + admin.username : (admin.chatId || admin.id)).slice(0, 22);
    rows.push([
      { text: "✏️ " + name, callback_data: "edadm:" + admin.id },
      { text: "🗑 " + String(admin.chatId || name).slice(0, 18), callback_data: "del:" + admin.id }
    ]);
  });
  candidates.slice(0, 6).forEach(function (sub) {
    rows.push([{ text: "➕ @" + String(sub.username).slice(0, 24), callback_data: "addu:" + sub.username }]);
  });
  rows.push([{ text: "➕ Tambah @username / ID", callback_data: "act:admin_add" }, { text: "➖ Hapus Manual", callback_data: "act:admin_remove" }]);
  rows.push([{ text: "🏠 Menu Utama", callback_data: "m:home" }]);

  showScreen(ctx, messageId, [
    notice || "",
    "👤 Admin efektif (" + effective.length + "): " + (effective.join(", ") || "-"),
    "",
    "Tersimpan di database (" + lines.length + "):",
    lines.length ? lines.join("\n") : "(kosong)",
    "",
    "Username terbaru yang bisa ditambah (" + subLines.length + "):",
    subLines.length ? subLines.join("\n") : "(kosong — minta calon admin kirim /chatid dulu)"
  ].filter(Boolean).join("\n"), ik(rows));
}

function handlePromosi(ctx, argsText, messageId) {
  var args = String(argsText || "").trim();
  var promo = getPromo();
  if (!args) {
    showScreen(ctx, messageId, [
      "📣 Promosi /start (" + (promo.enabled ? "AKTIF" : "NONAKTIF") + ")",
      "",
      promo.message,
      "",
      "WhatsApp: " + (promo.whatsapp || CFG.DEFAULT_WHATSAPP),
      "Instagram: " + (promo.instagramUrl || CFG.DEFAULT_INSTAGRAM_URL),
      "Tombol CTA: " + (promo.ctaUrl || "(tidak ada)"),
      "",
      "Pilih tombol di bawah, atau ketik /promosi <teks>."
    ].join("\n"), promoMenuKeyboard(promo));
    return;
  }
  var lower = args.toLowerCase();
  if (lower === "on" || lower === "off") {
    upsertPromo({ enabled: lower === "on" });
    handlePromosi(ctx, "", null);
    return;
  }
  if (lower === "broadcast") { broadcastPromoNow(ctx, null, messageId); return; }
  if (lower.indexOf("url ") === 0) {
    var rawUrl = args.slice(4).trim();
    var ctaUrl = rawUrl === "-" ? null : rawUrl;
    if (ctaUrl && !isTelegramSafeUrl(ctaUrl)) { send(ctx, "URL harus publik http/https (bukan localhost). Kirim '-' untuk reset."); return; }
    upsertPromo({ ctaUrl: ctaUrl });
    handlePromosi(ctx, "", null);
    return;
  }
  if (lower.indexOf("wa ") === 0 || lower.indexOf("whatsapp ") === 0) {
    var rawWa = args.replace(/^(wa|whatsapp)\s+/i, "").trim();
    var digits = rawWa.replace(/\D/g, "");
    var normalized = normalizeWhatsapp(digits);
    if (!normalized || digits.length < 9 || digits.length > 15) { send(ctx, "Nomor WhatsApp tidak valid. Contoh: 083186076296"); return; }
    upsertPromo({ whatsapp: normalized });
    handlePromosi(ctx, "", null);
    return;
  }
  if (lower.indexOf("ig ") === 0 || lower.indexOf("instagram ") === 0) {
    var rawIg = args.replace(/^(ig|instagram)\s+/i, "").trim();
    if (!isTelegramSafeUrl(rawIg)) { send(ctx, "URL Instagram harus publik http/https."); return; }
    upsertPromo({ instagramUrl: rawIg });
    handlePromosi(ctx, "", null);
    return;
  }
  if (args.length < 10 || args.length > 3000) { send(ctx, "Pesan promosi harus 10-3000 karakter."); return; }
  upsertPromo({ message: args });
  send(ctx, "✅ Pesan promosi /start diperbarui.", { reply_markup: menuKeyboard() });
}
