export function safeNext(value: string | undefined): string {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    value.length > 256
  )
    return "/onboarding";
  return value;
}

export type ApiError = {
  code?: string;
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function postAuth<T>(
  action: string,
  payload: unknown,
): Promise<T> {
  const response = await fetch(`/api/v1/auth/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin",
    body: JSON.stringify(payload),
  });
  if (response.status === 204) return undefined as T;
  const data = await response.json();
  if (!response.ok) throw data as ApiError;
  return data as T;
}
