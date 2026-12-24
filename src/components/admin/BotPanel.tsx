"use client";
import { useEffect, useState } from "react";
import { readClientJson, safeFetch } from "@/lib/http/client";
import type { AdminBotSettings } from "@/types/admin";

export function BotPanel({
  settings,
  onRefresh,
  onMessage,
}: {
  settings: AdminBotSettings;
  onRefresh: () => Promise<void>;
  onMessage: (msg: string, type: "ok" | "err") => void;
}) {
  const [message, setMessage] = useState(settings.promo.message);
  const [ctaUrl, setCtaUrl] = useState(settings.promo.ctaUrl || "");
  const [enabled, setEnabled] = useState(settings.promo.enabled);
  const [saving, setSaving] = useState(false);
  const [sending, setSending] = useState<null | "test" | "broadcast">(null);
  const [newAdminId, setNewAdminId] = useState("");
  const [newAdminLabel, setNewAdminLabel] = useState("");
  const [addingAdmin, setAddingAdmin] = useState(false);

  useEffect(() => {
    setMessage(settings.promo.message);
    setCtaUrl(settings.promo.ctaUrl || "");
    setEnabled(settings.promo.enabled);
  }, [settings.promo.updatedAt, settings.promo.message, settings.promo.ctaUrl, settings.promo.enabled]);

  async function savePromo(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await safeFetch("/api/admin/bot", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, ctaUrl, enabled }),
      });
      const data = await readClientJson<{ ok: boolean; error?: string }>(response);
      if (!response || !response.ok || !data?.ok) {
        onMessage(data?.error || "Gagal menyimpan promosi.", "err");
        return;
      }
      onMessage("Pesan promosi bot diperbarui.", "ok");
      await onRefresh();
    } finally {
      setSaving(false);
    }
  }

  async function sendAction(action: "test" | "broadcast") {
    if (action === "broadcast" && !window.confirm(`Kirim promo ke ${settings.subscriberCount} chat yang pernah membuka bot?`)) {
      return;
    }
    setSending(action);
    try {
      const response = await safeFetch("/api/admin/bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await readClientJson<{ ok: boolean; error?: string; sent?: number; failed?: number; total?: number }>(response);
      if (!response || !response.ok || !data?.ok) {
        onMessage(data?.error || "Gagal mengirim promosi.", "err");
        return;
      }
      onMessage(
        action === "test"
          ? `Contoh promo terkirim ke ${data.sent}/${data.total} chat admin.`
          : `Siaran selesai: ${data.sent ?? 0} berhasil, ${data.failed ?? 0} gagal.`,
        "ok",
      );
    } finally {
      setSending(null);
    }
  }

  async function addAdmin(event: React.FormEvent) {
    event.preventDefault();
    setAddingAdmin(true);
    try {
      const response = await safeFetch("/api/admin/bot/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatId: newAdminId, label: newAdminLabel }),
      });
      const data = await readClientJson<{ ok: boolean; error?: string }>(response);
      if (!response || !response.ok || !data?.ok) {
        onMessage(data?.error || "Gagal menambah admin bot.", "err");
        return;
      }
      setNewAdminId("");
      setNewAdminLabel("");
      onMessage("Admin bot ditambahkan & sudah dikirimi notifikasi.", "ok");
      await onRefresh();
    } finally {
      setAddingAdmin(false);
    }
  }

  async function removeAdmin(chatId: string) {
    if (!window.confirm(`Hapus chat ${chatId} dari daftar admin bot?`)) return;
    const response = await safeFetch("/api/admin/bot/admins", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chatId }),
    });
    if (!response || !response.ok) {
      onMessage("Gagal menghapus admin bot.", "err");
      return;
    }
    onMessage("Admin bot dihapus.", "ok");
    await onRefresh();
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <p className="text-[12px] font-semibold text-[#6a7687]">Token bot</p>
          <p className="mt-1 font-bold text-brand-navy">
            {settings.status.tokenConfigured ? "Terhubung ✅" : "Belum diisi ⚠️"}
          </p>
        </div>
        <div className="card p-5">
          <p className="text-[12px] font-semibold text-[#6a7687]">Chat admin</p>
          <p className="mt-1 font-bold text-brand-navy">{settings.status.adminChatCount} chat</p>
        </div>
        <div className="card p-5">
          <p className="text-[12px] font-semibold text-[#6a7687]">Subscriber bot</p>
          <p className="mt-1 font-bold text-brand-navy">{settings.subscriberCount} chat</p>
        </div>
      </div>

      <form onSubmit={savePromo} className="card space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-brand-navy">Pesan Promosi /start</h2>
          <span className="rounded-full bg-[#f7ebd2] px-3 py-1 text-[11px] font-semibold text-[#8a6a2a]">
            {enabled ? "Aktif" : "Nonaktif"}
          </span>
        </div>
        <div>
          <label className="label" htmlFor="bot-promo-message">Isi pesan *</label>
          <textarea
            id="bot-promo-message"
            className="input min-h-[180px] font-sans text-[14px] leading-6"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            minLength={10}
            required
          />
          <p className="mt-1 text-[12px] text-[#6a7687]">
            Ditampilkan saat calon klien menekan /start di Telegram. Maks 3000 karakter.
          </p>
        </div>
        <div>
          <label className="label" htmlFor="bot-promo-url">URL tombol (opsional)</label>
          <input
            id="bot-promo-url"
            className="input"
            value={ctaUrl}
            onChange={(event) => setCtaUrl(event.target.value)}
            placeholder="https://... (kosong = tautan form konsultasi website)"
          />
        </div>
        <label className="flex items-center gap-2 text-[14px] text-brand-navy">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(event) => setEnabled(event.target.checked)}
          />
          Aktifkan pesan promosi otomatis
        </label>
        <div className="flex flex-wrap gap-2">
          <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
            {saving ? "Menyimpan..." : "Simpan Promosi"}
          </button>
          <button
            type="button"
            disabled={sending !== null}
            onClick={() => void sendAction("test")}
            className="btn-outline disabled:opacity-60"
          >
            {sending === "test" ? "Mengirim..." : "Kirim Contoh ke Admin"}
          </button>
          <button
            type="button"
            disabled={sending !== null || settings.subscriberCount === 0}
            onClick={() => void sendAction("broadcast")}
            className="btn-outline disabled:opacity-50"
          >
            {sending === "broadcast" ? "Mengirim..." : `Siarkan ke ${settings.subscriberCount} Chat`}
          </button>
        </div>
      </form>

      <form onSubmit={addAdmin} className="card space-y-4 p-6">
        <div>
          <h2 className="font-display text-xl font-bold text-brand-navy">Admin Telegram</h2>
          <p className="mt-1 text-[13px] text-[#6a7687]">
            Admin dari database + <code>ADMIN_CHAT_IDS</code> di .env. Calon admin cukup kirim <code>/chatid</code> ke bot, lalu admin bisa mengetuk tombol <strong>➕ Tambah</strong> di menu <strong>👥 Admin Bot</strong> Telegram atau mendaftarkan di sini.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="label" htmlFor="bot-admin-id">Chat ID *</label>
            <input
              id="bot-admin-id"
              className="input"
              value={newAdminId}
              onChange={(event) => setNewAdminId(event.target.value)}
              placeholder="7798922950"
              pattern="[0-9]{5,20}"
              required
            />
          </div>
          <div>
            <label className="label" htmlFor="bot-admin-label">Label (opsional)</label>
            <input
              id="bot-admin-label"
              className="input"
              value={newAdminLabel}
              onChange={(event) => setNewAdminLabel(event.target.value)}
              placeholder="Admin kedua"
            />
          </div>
          <div className="flex items-end">
            <button type="submit" disabled={addingAdmin} className="btn-primary w-full justify-center disabled:opacity-60">
              {addingAdmin ? "Menambah..." : "Tambah Admin"}
            </button>
          </div>
        </div>
        <div className="space-y-2">
          {settings.admins.length === 0 && (
            <p className="text-[13px] text-[#6a7687]">Belum ada admin tersimpan di database.</p>
          )}
          {settings.admins.map((admin) => (
            <div
              key={admin.chatId}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e6dcc8] bg-[#fffaf0] px-4 py-3"
            >
              <div>
                <p className="text-[14px] font-bold text-brand-navy">{admin.chatId}</p>
                <p className="text-[12px] text-[#6a7687]">{admin.label || "Admin bot"}</p>
              </div>
              <button
                type="button"
                onClick={() => void removeAdmin(admin.chatId)}
                className="rounded-full border border-[#f0caca] px-3 py-1 text-[12px] font-semibold text-[#b33a2b] hover:bg-[#fff5f5]"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
        <p className="text-[12px] text-[#6a7687]">
          Efektif admin: {settings.effectiveAdmins.join(", ") || "(belum ada)"}
        </p>
      </form>

      <div className="card p-6">
        <h3 className="font-display text-lg font-bold text-brand-navy">Perintah Telegram</h3>
        <ul className="mt-3 space-y-2 text-[14px] leading-6 text-[#425168]">
          <li><code>/start</code> — kirim pesan promosi ke siapa pun yang membuka bot.</li>
          <li><code>/promosi</code> — lihat promosi saat ini (admin).</li>
          <li><code>/promosi &lt;teks&gt;</code> — ubah pesan promosi (admin).</li>
          <li><code>/promosi url &lt;link&gt;</code> — ubah tombol CTA; <code>/promosi url -</code> untuk reset (admin).</li>
          <li><code>/promosi on</code> / <code>/promosi off</code> — aktif/nonaktifkan promosi (admin).</li>
          <li><code>/chatid</code> — lihat chat ID sendiri (publik, untuk mendaftar jadi admin).</li>
          <li><code>/adminadd &lt;chatId&gt;</code> / <code>/adminremove &lt;chatId&gt;</code> / <code>/admins</code> — kelola admin bot (admin).</li>
          <li><code>/menu</code> — daftar perintah admin; <code>/leads</code>, <code>/reviews</code>, <code>/request</code>, <code>/testimoni</code>.</li>
        </ul>
        <p className="mt-3 text-[12px] text-[#6a7687]">
          Chat admin diatur lewat <code>ADMIN_CHAT_IDS</code> di <code>.env</code>; jalankan <code>npm run bot:chatid</code> setelah mengirim /start ke bot.
        </p>
      </div>
    </div>
  );
}
