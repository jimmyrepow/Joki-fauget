"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { site } from "@/data/site";

const categories = ["Umum", "Akademik", "Website & Programming", "Olah Data", "Dokumen & Desain", "Multimedia & Kreatif"];

export function ContactForm() {
  const sp = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [form, setForm] = useState({ name: "", contact: "", category: "Umum", deadline: "", budget: "", detail: "" });

  useEffect(() => {
    const s = sp.get("service");
    if (s && categories.includes(s)) setForm((f) => ({ ...f, category: s }));
  }, [sp]);

  function set<K extends keyof typeof form>(k: K, v: string) { setForm((f) => ({ ...f, [k]: v })); }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    if (!form.name.trim() || !form.contact.trim() || form.detail.trim().length < 10) {
      setStatus({ type: "err", msg: "Lengkapi nama, kontak, dan detail (min. 10 karakter)." });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/consultation", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Gagal mengirim.");
      setStatus({ type: "ok", msg: "Permintaan tersimpan. Kami akan menindaklanjuti lewat kontak yang Anda berikan." });
      setForm({ name: "", contact: "", category: "Umum", deadline: "", budget: "", detail: "" });
    } catch (err: any) {
      setStatus({ type: "err", msg: err.message || "Terjadi kesalahan." });
    } finally { setLoading(false); }
  }

  const waMsg = encodeURIComponent(`Halo Joki Fauget, saya ingin konsultasi.\n\nNama: ${form.name}\nKategori: ${form.category}\nDetail: ${form.detail}`);
  const waHref = site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${waMsg}` : null;

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#efe6d4] pb-4">
        <div>
          <p className="font-display text-lg font-bold text-brand-navy">Form Konsultasi</p>
          <p className="text-[13px] text-[#6a7687]">Respon cepat via WA/Instagram.</p>
        </div>
        <span className="rounded-full bg-[#eaf7ec] px-3 py-1 text-[11px] font-semibold text-[#2a7a45]">Aman & tersimpan</span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">Nama <span className="text-[#d9651f]">*</span></label>
          <input id="name" className="input" value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Nama Anda" required />
        </div>
        <div>
          <label className="label" htmlFor="contact">Kontak <span className="text-[#d9651f]">*</span></label>
          <input id="contact" className="input" value={form.contact} onChange={e=>set("contact",e.target.value)} placeholder="WA / Instagram / email" required />
        </div>
        <div>
          <label className="label" htmlFor="category">Kategori <span className="text-[#d9651f]">*</span></label>
          <select id="category" className="input" value={form.category} onChange={e=>set("category",e.target.value)}>
            {categories.map(c => <option key={c} value={c}>{c === "Umum" ? "Umum / belum pasti" : c}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="deadline">Tenggat waktu <span className="text-[#8a93a1]">(opsional)</span></label>
          <input id="deadline" className="input" value={form.deadline} onChange={e=>set("deadline",e.target.value)} placeholder="Contoh: minggu depan" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="budget">Estimasi budget <span className="text-[#8a93a1]">(opsional)</span></label>
          <input id="budget" className="input" value={form.budget} onChange={e=>set("budget",e.target.value)} placeholder="Boleh dikosongkan" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="detail">Detail kebutuhan <span className="text-[#d9651f]">*</span></label>
          <textarea id="detail" className="input min-h-[130px] resize-y" value={form.detail} onChange={e=>set("detail",e.target.value)} placeholder="Contoh: butuh landing page untuk kafe, sudah ada logo dan menu." required />
        </div>
      </div>

      {status && (
        <div className={`mt-4 rounded-xl px-4 py-3 text-sm ${status.type==="ok" ? "bg-[#eaf7ec] text-[#1e6b2e] border border-[#b9dfc2]" : "bg-[#fff5f5] text-[#b33a2b] border border-[#f0caca]"}`}>
          {status.msg}
        </div>
      )}

      <button type="submit" disabled={loading} className="btn-primary mt-5 w-full justify-center disabled:opacity-60">
        {loading ? "Menyimpan..." : "Kirim Permintaan"} <span aria-hidden>→</span>
      </button>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#6a7687]">
        <span>Atau hubungi langsung:</span>
        {waHref && <a href={waHref} target="_blank" rel="noopener" className="font-semibold text-[#1f7a44] hover:underline">WhatsApp</a>}
        <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener" className="font-semibold text-[#c45516] hover:underline">Instagram {site.instagramHandle}</a>
      </div>
      <p className="mt-3 text-[12px] leading-5 text-[#8a93a1]">Dengan mengirim form, data Anda disimpan untuk keperluan tindak lanjut konsultasi.</p>
    </form>
  );
}
