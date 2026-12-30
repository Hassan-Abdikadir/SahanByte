import type { ServiceItem } from "@sahanbyte/shared";
import { apiFetch } from "./client";

export function getServices(): Promise<ServiceItem[]> {
  return apiFetch<ServiceItem[]>("/services", { cache: "no-store" });
}

export function createService(data: Record<string, unknown>, accessToken: string) {
  return apiFetch<ServiceItem>("/services", {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}` },
    body: JSON.stringify(data),
  });
}

export function updateService(id: string, data: Record<string, unknown>, accessToken: string) {
  return apiFetch<ServiceItem>(`/services/${id}`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${accessToken}` },
    body: JSON.stringify(data),
  });
}

export function deleteService(id: string, accessToken: string) {
  return apiFetch<{ deleted: boolean; id: string }>(`/services/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${accessToken}` },
  });
}
