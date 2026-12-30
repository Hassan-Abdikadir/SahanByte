const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({ message: "Request failed" }));
    const message = Array.isArray(errorBody.message)
      ? errorBody.message.join(", ")
      : errorBody.message || "Request failed";
    throw new Error(message);
  }

  const json = await response.json();
  return (json?.data ?? json) as T;
}
