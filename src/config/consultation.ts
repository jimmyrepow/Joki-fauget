export const consultationCategories = [
  "Umum",
  "Akademik",
  "Website & Programming",
  "Olah Data",
  "Dokumen & Desain",
  "Multimedia & Kreatif",
] as const;

export const defaultConsultationCategory = "Umum";

export const consultationLimits = {
  name: 100,
  contact: 120,
  category: 80,
  deadline: 120,
  budget: 120,
  detail: 4000,
  minDetail: 10,
} as const;

export const consultationMessages = {
  nameRequired: "Nama wajib diisi.",
  contactRequired: "Kontak wajib diisi.",
  detailTooShort: "Detail kebutuhan minimal 10 karakter.",
  clientValidation: "Lengkapi nama, kontak, dan detail (min. 10 karakter).",
  saveFailed: "Gagal menyimpan. Coba lagi atau hubungi via Instagram.",
  success: "Permintaan tersimpan. Kami akan menindaklanjuti lewat kontak yang Anda berikan.",
} as const;
