import { apiFetch } from "@/lib/api/fetcher";
import type { DealDetail, DealSearchParams, DealSummary } from "@/lib/types";

export function getTopDeals(params: DealSearchParams = {}) {
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") {
      continue;
    }

    searchParams.set(key, String(value));
  }

  return apiFetch<DealSummary[]>(`/api/v1/deals?${searchParams.toString()}`);
}

export function getDealDetail(appId: number) {
  return apiFetch<DealDetail>(`/api/v1/deals/${appId}`);
}
