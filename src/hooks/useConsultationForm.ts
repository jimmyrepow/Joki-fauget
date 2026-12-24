"use client";
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  consultationCategories,
  consultationMessages,
  defaultConsultationCategory,
} from "@/config/consultation";
import { postConsultation } from "@/lib/api/consultation-client";
import { validateConsultationInput } from "@/lib/validation/consultation";
import type { ConsultationFormState, FormStatus } from "@/types/consultation";

const initialForm: ConsultationFormState = {
  name: "",
  contact: "",
  category: defaultConsultationCategory,
  deadline: "",
  budget: "",
  detail: "",
};

export function useConsultationForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<ConsultationFormState>(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<FormStatus | null>(null);

  useEffect(() => {
    const service = searchParams.get("service");
    if (service && (consultationCategories as readonly string[]).includes(service)) {
      setForm((current) => ({ ...current, category: service }));
    }
  }, [searchParams]);

  const setField = useCallback(
    <K extends keyof ConsultationFormState>(key: K, value: ConsultationFormState[K]) => {
      setForm((current) => ({ ...current, [key]: value }));
    },
    [],
  );

  const resetForm = useCallback(() => setForm(initialForm), []);

  const submit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      setStatus(null);

      const validation = validateConsultationInput(form);
      if (!validation.ok) {
        setStatus({ type: "err", msg: validation.error });
        return;
      }

      setLoading(true);
      try {
        const result = await postConsultation(form);
        if (!result.ok) {
          setStatus({ type: "err", msg: result.error });
          return;
        }
        setStatus({ type: "ok", msg: consultationMessages.success });
        resetForm();
      } catch (error) {
        setStatus({
          type: "err",
          msg: error instanceof Error ? error.message : "Terjadi kesalahan.",
        });
      } finally {
        setLoading(false);
      }
    },
    [form, resetForm],
  );

  return { form, loading, status, setField, submit };
}
