import type { consultationCategories } from "@/config/consultation";

export type ConsultationCategory = (typeof consultationCategories)[number];

export type ConsultationFormState = {
  name: string;
  contact: string;
  category: string;
  deadline: string;
  budget: string;
  detail: string;
};

export type ConsultationPayload = {
  name: string;
  contact: string;
  category: string;
  deadline: string | null;
  budget: string | null;
  detail: string;
  source: "website";
};

export type ConsultationRecord = {
  id: string;
  createdAt: Date;
  name: string;
  contact: string;
  category: string;
  deadline: string | null;
  budget: string | null;
  detail: string;
};

export type TelegramNotificationResult =
  | { ok: true; skipped: false }
  | { ok: false; skipped: boolean; reason?: string };

export type TelegramNotificationStatus = {
  sent: boolean;
  skipped?: boolean;
};

export type ConsultationResponse =
  | { ok: true; id: string; telegram: TelegramNotificationStatus }
  | { ok: false; error: string };

export type FormStatus = {
  type: "ok" | "err";
  msg: string;
};
