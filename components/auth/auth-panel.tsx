"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { getMe, login, signUp } from "@/lib/api/auth";
import { ApiClientError } from "@/lib/api/fetcher";
import { clearAccessToken, getAccessToken, saveAccessToken } from "@/lib/auth/token";
import type { LoginRequest, LoginResponse, SignUpRequest, SignUpResponse, UserMeResponse } from "@/lib/types";

const initialSignUpForm: SignUpRequest = {
  email: "",
  password: "",
  nickname: "",
};

const initialLoginForm: LoginRequest = {
  email: "",
  password: "",
};

type AuthMode = "login" | "signup";

export function AuthPanel() {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [mode, setMode] = useState<AuthMode>("login");
  const [signUpForm, setSignUpForm] = useState<SignUpRequest>(initialSignUpForm);
  const [loginForm, setLoginForm] = useState<LoginRequest>(initialLoginForm);
  const [loginFormError, setLoginFormError] = useState<string | null>(null);
  const [signUpFormError, setSignUpFormError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    setAccessToken(getAccessToken());
  }, []);

  const meQuery = useQuery<UserMeResponse, ApiClientError>({
    enabled: Boolean(accessToken),
    queryKey: ["me", accessToken],
    queryFn: () => getMe(accessToken ?? ""),
  });

  const signUpMutation = useMutation<SignUpResponse, ApiClientError, SignUpRequest>({
    mutationFn: signUp,
    onSuccess: (data) => {
      setSignUpForm(initialSignUpForm);
      setLoginForm((current) => ({ ...current, email: data.email }));
      setMode("login");
    },
  });

  const loginMutation = useMutation<LoginResponse, ApiClientError, LoginRequest>({
    mutationFn: login,
    onSuccess: (data) => {
      saveAccessToken(data.accessToken);
      setAccessToken(data.accessToken);
      setLoginForm(initialLoginForm);
    },
  });

  const handleSignUpSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationMessage = validateSignUpForm(signUpForm);

    if (validationMessage) {
      setSignUpFormError(validationMessage);
      return;
    }

    setSignUpFormError(null);
    signUpMutation.mutate({
      email: signUpForm.email.trim(),
      password: signUpForm.password,
      nickname: signUpForm.nickname.trim(),
    });
  };

  const handleLoginSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationMessage = validateLoginForm(loginForm);

    if (validationMessage) {
      setLoginFormError(validationMessage);
      return;
    }

    setLoginFormError(null);
    loginMutation.mutate({
      email: loginForm.email.trim(),
      password: loginForm.password,
    });
  };

  const handleLogout = () => {
    clearAccessToken();
    setAccessToken(null);
    queryClient.removeQueries({ queryKey: ["me"] });
  };

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-7xl gap-6 px-6 py-8 md:px-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(360px,0.55fr)]">
      <section className="min-w-0 rounded-[28px] border border-[var(--line-color)] bg-[var(--bg-secondary)] p-6 shadow-panel backdrop-blur md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">Account</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Lootwise 계정</h1>
          </div>
          <div className="grid h-11 grid-cols-2 rounded-2xl border border-[var(--line-color)] bg-[var(--bg-elevated)] p-1">
            <ModeButton active={mode === "login"} label="로그인" onClick={() => setMode("login")} />
            <ModeButton active={mode === "signup"} label="회원가입" onClick={() => setMode("signup")} />
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(260px,0.7fr)]">
          <div className="min-w-0">
            {mode === "login" ? (
              <LoginForm
                disabled={loginMutation.isPending}
                error={loginMutation.error}
                errorMessage={resolveLoginErrorMessage(loginMutation.error)}
                form={loginForm}
                formError={loginFormError}
                success={loginMutation.isSuccess ? "로그인되었습니다." : undefined}
                onChange={(nextForm) => {
                  setLoginForm(nextForm);
                  setLoginFormError(null);
                }}
                onSubmit={handleLoginSubmit}
              />
            ) : (
              <SignUpForm
                disabled={signUpMutation.isPending}
                error={signUpMutation.error}
                errorMessage={resolveSignUpErrorMessage(signUpMutation.error)}
                form={signUpForm}
                formError={signUpFormError}
                success={signUpMutation.isSuccess ? "회원가입이 완료되었습니다. 로그인할 수 있습니다." : undefined}
                onChange={(nextForm) => {
                  setSignUpForm(nextForm);
                  setSignUpFormError(null);
                }}
                onSubmit={handleSignUpSubmit}
              />
            )}
          </div>

          <aside className="min-w-0 rounded-2xl border border-[var(--line-color)] bg-[var(--bg-elevated)] p-5">
            <p className="text-sm font-medium text-[var(--text-muted)]">현재 세션</p>
            {accessToken ? (
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-100">
                  로그인 상태
                </div>
                <TokenPreview accessToken={accessToken} />
                <button
                  className="h-11 w-full rounded-2xl border border-[var(--line-color)] px-4 text-sm font-semibold transition hover:bg-black/5 dark:hover:bg-white/5"
                  type="button"
                  onClick={handleLogout}
                >
                  로그아웃
                </button>
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-[var(--line-color)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-muted)]">
                로그인 전
              </div>
            )}
          </aside>
        </div>
      </section>

      <ProfileCard accessToken={accessToken} meQuery={meQuery} />
    </main>
  );
}

function ModeButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      className={`rounded-xl px-4 text-sm font-semibold transition ${
        active ? "bg-ink text-white dark:bg-white dark:text-ink" : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
      }`}
      type="button"
      onClick={onClick}
    >
      {label}
    </button>
  );
}

function LoginForm({
  form,
  disabled,
  success,
  error,
  errorMessage,
  formError,
  onChange,
  onSubmit,
}: {
  form: LoginRequest;
  disabled: boolean;
  success?: string;
  error: ApiClientError | null;
  errorMessage?: string;
  formError: string | null;
  onChange: (form: LoginRequest) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form className="grid gap-4" noValidate onSubmit={onSubmit}>
      <FormField
        label="이메일"
        name="login-email"
        type="email"
        value={form.email}
        onChange={(email) => onChange({ ...form, email })}
      />
      <FormField
        label="비밀번호"
        name="login-password"
        type="password"
        value={form.password}
        onChange={(password) => onChange({ ...form, password })}
      />
      <SubmitButton disabled={disabled} pendingText="로그인 중" text="로그인" />
      <Feedback error={error} errorMessage={errorMessage} formError={formError} success={success} />
    </form>
  );
}

function SignUpForm({
  form,
  disabled,
  success,
  error,
  errorMessage,
  formError,
  onChange,
  onSubmit,
}: {
  form: SignUpRequest;
  disabled: boolean;
  success?: string;
  error: ApiClientError | null;
  errorMessage?: string;
  formError: string | null;
  onChange: (form: SignUpRequest) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form className="grid gap-4" noValidate onSubmit={onSubmit}>
      <FormField
        label="이메일"
        name="signup-email"
        type="email"
        value={form.email}
        onChange={(email) => onChange({ ...form, email })}
      />
      <FormField
        label="비밀번호"
        name="signup-password"
        type="password"
        value={form.password}
        onChange={(password) => onChange({ ...form, password })}
      />
      <FormField
        label="닉네임"
        name="signup-nickname"
        type="text"
        value={form.nickname}
        onChange={(nickname) => onChange({ ...form, nickname })}
      />
      <SubmitButton disabled={disabled} pendingText="가입 중" text="회원가입" />
      <Feedback error={error} errorMessage={errorMessage} formError={formError} success={success} />
    </form>
  );
}

function FormField({
  label,
  name,
  type,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type: "email" | "password" | "text";
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex min-w-0 flex-col gap-2 text-sm font-medium text-[var(--text-muted)]">
      {label}
      <input
        className="h-12 w-full rounded-2xl border border-[var(--line-color)] bg-[var(--bg-elevated)] px-4 text-base text-[var(--text-primary)] outline-none transition focus:border-mint"
        name={name}
        required
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function SubmitButton({ disabled, text, pendingText }: { disabled: boolean; text: string; pendingText: string }) {
  return (
    <button
      className="mt-1 h-12 rounded-2xl bg-ink px-5 text-sm font-semibold text-white transition hover:bg-[#10253d] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-ink dark:hover:bg-slate-200"
      disabled={disabled}
      type="submit"
    >
      {disabled ? pendingText : text}
    </button>
  );
}

function ProfileCard({
  accessToken,
  meQuery,
}: {
  accessToken: string | null;
  meQuery: ReturnType<typeof useQuery<UserMeResponse, ApiClientError>>;
}) {
  return (
    <section className="min-w-0 rounded-[28px] border border-[var(--line-color)] bg-[var(--bg-secondary)] p-6 shadow-panel backdrop-blur md:p-8">
      <p className="text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">Profile</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight">내 정보</h2>

      {!accessToken ? <StatePanel title="로그인이 필요합니다" description="계정으로 로그인하면 프로필을 불러옵니다." /> : null}
      {accessToken && meQuery.isPending ? <StatePanel title="불러오는 중" description="프로필 정보를 가져오고 있습니다." /> : null}
      {accessToken && meQuery.isError ? (
        <StatePanel title={`요청 실패 (${meQuery.error.status})`} description={meQuery.error.message} accent="error" />
      ) : null}
      {accessToken && meQuery.isSuccess ? (
        <dl className="mt-6 grid gap-3">
          <ProfileRow label="userId" value={String(meQuery.data.userId)} />
          <ProfileRow label="email" value={meQuery.data.email} />
          <ProfileRow label="nickname" value={meQuery.data.nickname} />
          <ProfileRow label="role" value={meQuery.data.role} />
          <ProfileRow label="status" value={meQuery.data.status} />
        </dl>
      ) : null}
    </section>
  );
}

function TokenPreview({ accessToken }: { accessToken: string }) {
  const preview = accessToken.length > 18 ? `${accessToken.slice(0, 10)}...${accessToken.slice(-6)}` : accessToken;

  return (
    <div className="rounded-2xl border border-[var(--line-color)] bg-[var(--bg-secondary)] p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Access Token</p>
      <p className="mt-2 break-words text-sm font-medium">{preview}</p>
    </div>
  );
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[var(--line-color)] bg-[var(--bg-elevated)] p-4">
      <dt className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{label}</dt>
      <dd className="mt-2 min-w-0 break-words text-base font-semibold">{value}</dd>
    </div>
  );
}

function Feedback({
  success,
  error,
  errorMessage,
  formError,
}: {
  success?: string;
  error: ApiClientError | null;
  errorMessage?: string;
  formError: string | null;
}) {
  if (formError) {
    return <StatusMessage message={formError} tone="error" />;
  }

  if (success) {
    return <StatusMessage message={success} tone="success" />;
  }

  if (error) {
    return <StatusMessage message={errorMessage ?? `요청 실패 (${error.status}): ${error.message}`} tone="error" />;
  }

  return null;
}

function validateLoginForm(form: LoginRequest) {
  if (!form.email.trim() || !form.password) {
    return "이메일과 비밀번호를 입력해주세요.";
  }

  if (!isValidEmail(form.email)) {
    return "올바른 이메일 주소를 입력해주세요.";
  }

  return null;
}

function validateSignUpForm(form: SignUpRequest) {
  if (!form.email.trim() || !form.password || !form.nickname.trim()) {
    return "회원가입 정보를 모두 입력해주세요.";
  }

  if (!isValidEmail(form.email)) {
    return "올바른 이메일 주소를 입력해주세요.";
  }

  if (form.password.length < 8 || form.password.length > 72) {
    return "비밀번호는 8자 이상 72자 이하로 입력해주세요.";
  }

  const nickname = form.nickname.trim();

  if (nickname.length < 2 || nickname.length > 30) {
    return "닉네임은 2자 이상 30자 이하로 입력해주세요.";
  }

  if (!/^[A-Za-z0-9가-힣_]+$/.test(nickname)) {
    return "닉네임은 한글, 영문, 숫자, 밑줄만 사용할 수 있습니다.";
  }

  return null;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function resolveLoginErrorMessage(error: ApiClientError | null) {
  if (!error) {
    return undefined;
  }

  if (error.status === 401) {
    return "아이디 또는 비밀번호가 일치하지 않습니다.";
  }

  return `요청 실패 (${error.status}): ${error.message}`;
}

function resolveSignUpErrorMessage(error: ApiClientError | null) {
  if (!error) {
    return undefined;
  }

  if (error.status === 400) {
    return resolveSignUpValidationMessage(error.message);
  }

  if (error.status === 409) {
    return "이미 가입된 이메일입니다.";
  }

  return `회원가입을 완료하지 못했습니다. 잠시 후 다시 시도해주세요.`;
}

function resolveSignUpValidationMessage(message: string) {
  const normalized = message.toLowerCase();

  if (normalized.includes("email")) {
    return "올바른 이메일 주소를 입력해주세요.";
  }

  if (normalized.includes("password")) {
    return "비밀번호는 8자 이상 72자 이하로 입력해주세요.";
  }

  if (normalized.includes("nickname")) {
    return "닉네임은 2자 이상 30자 이하로 입력해주세요.";
  }

  return "입력한 회원가입 정보를 다시 확인해주세요.";
}

function StatusMessage({ message, tone }: { message: string; tone: "success" | "error" }) {
  const className =
    tone === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-100"
      : "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-100";

  return <p className={`rounded-2xl border px-4 py-3 text-sm leading-6 ${className}`}>{message}</p>;
}

function StatePanel({
  title,
  description,
  accent = "default",
}: {
  title: string;
  description: string;
  accent?: "default" | "error";
}) {
  const accentClass =
    accent === "error"
      ? "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-100"
      : "border-[var(--line-color)] bg-[var(--bg-elevated)] text-[var(--text-primary)]";

  return (
    <div className={`mt-6 rounded-2xl border p-4 ${accentClass}`}>
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 opacity-80">{description}</p>
    </div>
  );
}
