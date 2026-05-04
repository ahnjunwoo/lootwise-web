import { apiFetch } from "@/lib/api/fetcher";
import type { LoginRequest, LoginResponse, SignUpRequest, SignUpResponse, UserMeResponse } from "@/lib/types";

export function signUp(request: SignUpRequest) {
  return apiFetch<SignUpResponse>("/api/v1/auth/signup", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });
}

export function login(request: LoginRequest) {
  return apiFetch<LoginResponse>("/api/v1/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });
}

export function getMe(accessToken: string) {
  return apiFetch<UserMeResponse>("/api/v1/users/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}
