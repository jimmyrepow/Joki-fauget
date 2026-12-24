"use client";
import { consultationCategories } from "@/config/consultation";
import { getWhatsappLink, links } from "@/config/links";
import { site } from "@/config/site";
import { FormField } from "@/components/consultation/FormField";
import { FormStatusMessage } from "@/components/consultation/FormStatusMessage";
import { useConsultationForm } from "@/hooks/useConsultationForm";
import { buildWhatsappConsultationMessage } from "@/lib/format/contact";

export function ContactForm() {
  const { form, loading, status, setField, submit } = useConsultationForm();
  const waHref = getWhatsappLink(buildWhatsappConsultationMessage(form));

  return (
    <form onSubmit={submit} className="card p-6 sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#efe6d4] pb-4">
        <div>
          <p className="font-display text-lg font-bold text-brand-navy">Form Konsultasi</p>
          <p className="text-[13px] text-[#6a7687]">Respon cepat via WA/Instagram.</p>
        </div>
        <span className="rounded-full bg-[#eaf7ec] px-3 py-1 text-[11px] font-semibold text-[#2a7a45]">
          Aman &amp; tersimpan
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="name" label="Nama" required>
          <input
            id="name"
            className="input"
            value={form.name}
            onChange={(event) => setField("name", event.target.value)}
            placeholder="Nama Anda"
            required
          />
        </FormField>

        <FormField id="contact" label="Kontak" required>
          <input
            id="contact"
            className="input"
            value={form.contact}
            onChange={(event) => setField("contact", event.target.value)}
            placeholder="WA / Instagram / email"
            required
          />
        </FormField>

        <FormField id="category" label="Kategori" required>
          <select
            id="category"
            className="input"
            value={form.category}
            onChange={(event) => setField("category", event.target.value)}
          >
            {consultationCategories.map((category) => (
              <option key={category} value={category}>
                {category === "Umum" ? "Umum / belum pasti" : category}
              </option>
            ))}
          </select>
        </FormField>

        <FormField id="deadline" label="Tenggat waktu" optional>
          <input
            id="deadline"
            className="input"
            value={form.deadline}
            onChange={(event) => setField("deadline", event.target.value)}
            placeholder="Contoh: minggu depan"
          />
        </FormField>

        <FormField id="budget" label="Estimasi budget" optional className="sm:col-span-2">
          <input
            id="budget"
            className="input"
            value={form.budget}
            onChange={(event) => setField("budget", event.target.value)}
            placeholder="Boleh dikosongkan"
          />
        </FormField>

        <FormField id="detail" label="Detail kebutuhan" required className="sm:col-span-2">
          <textarea
            id="detail"
            className="input min-h-[130px] resize-y"
            value={form.detail}
            onChange={(event) => setField("detail", event.target.value)}
            placeholder="Contoh: butuh landing page untuk kafe, sudah ada logo dan menu."
            required
          />
        </FormField>
      </div>

      {status && <FormStatusMessage status={status} />}

      <button
        type="submit"
        disabled={loading}
        className="btn-primary mt-5 w-full justify-center disabled:opacity-60"
      >
        {loading ? "Menyimpan..." : "Kirim Permintaan"} <span aria-hidden>→</span>
      </button>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#6a7687]">
        <span>Atau hubungi langsung:</span>
        {waHref && (
          <a
            href={waHref}
            target="_blank"
            rel="noopener"
            className="font-semibold text-[#1f7a44] hover:underline"
          >
            WhatsApp
          </a>
        )}
        <a
          href={links.instagram}
          target="_blank"
          rel="noopener"
          className="font-semibold text-[#c45516] hover:underline"
        >
          Instagram {site.instagramHandle}
        </a>
      </div>
      <p className="mt-3 text-[12px] leading-5 text-[#8a93a1]">
        Dengan mengirim form, data Anda disimpan untuk keperluan tindak lanjut konsultasi.
      </p>
    </form>
  );
}
