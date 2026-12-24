import { NextResponse } from "next/server";

export function jsonOk<T>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

export function jsonError(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function readJson(raw: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await raw.json();
    return body && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export function str(value: unknown, maxLength = 2000): string {
  return String(value ?? "").trim().slice(0, maxLength);
}
