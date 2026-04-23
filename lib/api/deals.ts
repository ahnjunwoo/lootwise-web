import { apiFetch } from "@/lib/api/fetcher";
import type { DealDetail, DealSummary } from "@/lib/types";

export function getTopDeals(limit = 20) {
  const searchParams = new URLSearchParams({
    limit: String(limit),
  });

  return apiFetch<DealSummary[]>(`/api/v1/deals?${searchParams.toString()}`);
}

export function getDealDetail(appId: number) {
  return apiFetch<DealDetail>(`/api/v1/deals/${appId}`);
}

