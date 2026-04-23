import { API_BASE_URL } from "@/lib/api/config";
import type { ApiErrorResponse } from "@/lib/types";

export class ApiClientError extends Error {
  status: number;
  timestamp?: string;

  constructor(status: number, message: string, timestamp?: string) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.timestamp = timestamp;
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const fallbackMessage = `Request failed with status ${response.status}`;
    let errorBody: ApiErrorResponse | undefined;

    try {
      errorBody = (await response.json()) as ApiErrorResponse;
    } catch {
      errorBody = undefined;
    }

    throw new ApiClientError(response.status, errorBody?.message ?? fallbackMessage, errorBody?.timestamp);
  }

  return (await response.json()) as T;
}

