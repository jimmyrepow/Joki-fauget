import {
  consultationLimits,
  consultationMessages,
  defaultConsultationCategory,
} from "@/config/consultation";
import type { ConsultationPayload } from "@/types/consultation";

export type ConsultationValidationResult =
  | { ok: true; data: ConsultationPayload }
  | { ok: false; error: string };

export function sanitizeText(value: unknown, maxLength: number): string {
  return String(value ?? "").trim().slice(0, maxLength);
}

export function validateConsultationInput(raw: unknown): ConsultationValidationResult {
  const body = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;

  const name = sanitizeText(body.name, consultationLimits.name);
  const contact = sanitizeText(body.contact, consultationLimits.contact);
  const category =
    sanitizeText(body.category, consultationLimits.category) || defaultConsultationCategory;
  const deadline = sanitizeText(body.deadline, consultationLimits.deadline);
  const budget = sanitizeText(body.budget, consultationLimits.budget);
  const detail = sanitizeText(body.detail, consultationLimits.detail);

  if (!name) return { ok: false, error: consultationMessages.nameRequired };
  if (!contact) return { ok: false, error: consultationMessages.contactRequired };
  if (detail.length < consultationLimits.minDetail) {
    return { ok: false, error: consultationMessages.detailTooShort };
  }

  return {
    ok: true,
    data: {
      name,
      contact,
      category,
      deadline: deadline || null,
      budget: budget || null,
      detail,
      source: "website",
    },
  };
}
