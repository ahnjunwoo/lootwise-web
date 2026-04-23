"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import type { FormEvent } from "react";
import { useState } from "react";
import { getTopDeals } from "@/lib/api/deals";
import { ApiClientError } from "@/lib/api/fetcher";
import type { DealSearchParams, DealSort, DealSummary } from "@/lib/types";
import { formatCompactCurrency, formatCurrency, formatDiscount, resolvePriceLabel } from "@/lib/utils/format";

const SORT_OPTIONS: Array<{ label: string; value: DealSort }> = [
  { label: "할인율 높은 순", value: "DISCOUNT_DESC" },
  { label: "가격 낮은 순", value: "PRICE_ASC" },
  { label: "리뷰 수 많은 순", value: "REVIEW_COUNT_DESC" },
  { label: "리뷰 점수 높은 순", value: "REVIEW_SCORE_DESC" },
  { label: "최신 할인 순", value: "LATEST_DESC" },
];

export function DealsList() {
  const [filtersInput, setFiltersInput] = useState({
    keyword: "",
    minDiscountPercent: "",
    maxFinalPrice: "",
    minReviewScore: "",
    reviewScoreDesc: "",
    sort: "DISCOUNT_DESC" as DealSort,
    limit: "20",
  });
  const [filters, setFilters] = useState<DealSearchParams>({
    sort: "DISCOUNT_DESC",
    limit: 20,
  });

  const dealsQuery = useQuery<DealSummary[], ApiClientError>({
    queryKey: ["deals", filters],
    queryFn: () => getTopDeals(filters),
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setFilters({
      keyword: normalizeString(filtersInput.keyword),
      minDiscountPercent: clampNumber(filtersInput.minDiscountPercent, 1, 100),
      maxFinalPrice: clampNumber(filtersInput.maxFinalPrice, 0),
      minReviewScore: clampNumber(filtersInput.minReviewScore, 0, 100),
      reviewScoreDesc: normalizeString(filtersInput.reviewScoreDesc),
      sort: filtersInput.sort,
      limit: clampNumber(filtersInput.limit, 1, 100) ?? 20,
    });
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-6 py-10 md:px-10">
      <section className="relative overflow-hidden rounded-[36px] border border-[var(--line-color)] bg-[var(--bg-secondary)] px-8 py-8 shadow-panel backdrop-blur md:px-10 md:py-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(124,226,195,0.18),transparent_32%),radial-gradient(circle_at_85%_15%,rgba(255,140,105,0.18),transparent_26%)]" />
        <div className="relative grid gap-8 xl:grid-cols-[minmax(0,1.15fr)_360px] xl:items-start">
          <div className="space-y-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--line-color)] bg-black/5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-[var(--text-muted)] dark:bg-white/5">
              <span className="h-2 w-2 rounded-full bg-mint" />
              Featured Steam Deals
            </div>

            <div>
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                지금 가장 눈에 띄는
                <br />
                Steam 할인만 빠르게 모아봅니다.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-muted)] md:text-base">
                할인율, 실제 결제 가격, 리뷰 분위기를 한 카드 안에서 바로 비교하고 상세 페이지로 이어지는
                실사용형 딜 탐색 화면입니다.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-sm">
              <div className="rounded-2xl border border-[var(--line-color)] bg-black/5 px-4 py-3 dark:bg-white/5">
                오늘의 인기 할인 게임
              </div>
              <div className="rounded-2xl border border-[var(--line-color)] bg-black/5 px-4 py-3 dark:bg-white/5">
                가격과 리뷰를 한눈에 비교
              </div>
              <div className="rounded-2xl border border-[var(--line-color)] bg-black/5 px-4 py-3 dark:bg-white/5">
                상세 페이지로 즉시 이동
              </div>
            </div>
          </div>

          <aside className="rounded-[30px] border border-[var(--line-color)] bg-[var(--bg-elevated)] p-5">
            <div className="space-y-4">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">Browse Deals</p>
                <h2 className="mt-2 text-2xl font-semibold">탐색 조건</h2>
              </div>

              <form className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end" onSubmit={handleSubmit}>
                <div className="grid gap-3 sm:col-span-2 sm:grid-cols-[minmax(0,1fr)_minmax(220px,1.2fr)]">
                  <label className="flex min-w-0 flex-col gap-2 text-sm text-[var(--text-muted)]">
                    게임명
                    <input
                      className="h-12 w-full rounded-2xl border border-[var(--line-color)] bg-transparent px-4 text-base text-[var(--text-primary)] outline-none transition focus:border-mint"
                      name="keyword"
                      type="text"
                      value={filtersInput.keyword}
                      onChange={(event) => setFiltersInput((current) => ({ ...current, keyword: event.target.value }))}
                    />
                  </label>
                  <label className="flex min-w-0 flex-col gap-2 text-sm text-[var(--text-muted)]">
                    정렬
                    <select
                      className="h-12 w-full rounded-2xl border border-[var(--line-color)] bg-transparent px-4 pr-10 text-base text-[var(--text-primary)] outline-none transition focus:border-mint"
                      name="sort"
                      value={filtersInput.sort}
                      onChange={(event) =>
                        setFiltersInput((current) => ({ ...current, sort: event.target.value as DealSort }))
                      }
                    >
                      {SORT_OPTIONS.map((option) => (
                        <option key={option.value} className="bg-[var(--bg-elevated)] text-[var(--text-primary)]" value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex min-w-0 flex-col gap-2 text-sm text-[var(--text-muted)]">
                    최소 할인율
                    <input
                      className="h-12 w-full rounded-2xl border border-[var(--line-color)] bg-transparent px-4 text-base text-[var(--text-primary)] outline-none transition focus:border-mint"
                      inputMode="numeric"
                      max={100}
                      min={1}
                      name="minDiscountPercent"
                      type="number"
                      value={filtersInput.minDiscountPercent}
                      onChange={(event) =>
                        setFiltersInput((current) => ({ ...current, minDiscountPercent: event.target.value }))
                      }
                    />
                  </label>
                  <label className="flex min-w-0 flex-col gap-2 text-sm text-[var(--text-muted)]">
                    최대 가격
                    <input
                      className="h-12 w-full rounded-2xl border border-[var(--line-color)] bg-transparent px-4 text-base text-[var(--text-primary)] outline-none transition focus:border-mint"
                      inputMode="numeric"
                      min={0}
                      name="maxFinalPrice"
                      type="number"
                      value={filtersInput.maxFinalPrice}
                      onChange={(event) =>
                        setFiltersInput((current) => ({ ...current, maxFinalPrice: event.target.value }))
                      }
                    />
                  </label>
                  <label className="flex min-w-0 flex-col gap-2 text-sm text-[var(--text-muted)]">
                    최소 리뷰 점수
                    <input
                      className="h-12 w-full rounded-2xl border border-[var(--line-color)] bg-transparent px-4 text-base text-[var(--text-primary)] outline-none transition focus:border-mint"
                      inputMode="numeric"
                      max={100}
                      min={0}
                      name="minReviewScore"
                      type="number"
                      value={filtersInput.minReviewScore}
                      onChange={(event) =>
                        setFiltersInput((current) => ({ ...current, minReviewScore: event.target.value }))
                      }
                    />
                  </label>
                  <label className="flex min-w-0 flex-col gap-2 text-sm text-[var(--text-muted)]">
                    리뷰 문구
                    <input
                      className="h-12 w-full rounded-2xl border border-[var(--line-color)] bg-transparent px-4 text-base text-[var(--text-primary)] outline-none transition focus:border-mint"
                      name="reviewScoreDesc"
                      type="text"
                      value={filtersInput.reviewScoreDesc}
                      onChange={(event) =>
                        setFiltersInput((current) => ({ ...current, reviewScoreDesc: event.target.value }))
                      }
                    />
                  </label>
                </div>
                <label className="flex min-w-0 flex-col gap-2 text-sm text-[var(--text-muted)]">
                  조회 개수
                  <input
                    className="h-12 w-full rounded-2xl border border-[var(--line-color)] bg-transparent px-4 text-base text-[var(--text-primary)] outline-none transition focus:border-mint"
                    inputMode="numeric"
                    max={100}
                    min={1}
                    name="limit"
                    type="number"
                    value={filtersInput.limit}
                    onChange={(event) => setFiltersInput((current) => ({ ...current, limit: event.target.value }))}
                  />
                </label>
                <button
                  className="h-12 min-w-[124px] rounded-2xl bg-ink px-5 text-sm font-semibold text-white transition hover:bg-[#10253d] dark:bg-white dark:text-ink dark:hover:bg-slate-200"
                  type="submit"
                >
                  새로고침
                </button>
              </form>

              <div className="rounded-2xl border border-[var(--line-color)] bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-muted)]">
                현재 조건 기준 상위 {filters.limit ?? 20}개 딜을 우선 노출합니다.
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Steam Top Deals</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">실시간으로 할인 강도가 높은 게임을 우선 노출합니다.</p>
          </div>
          {dealsQuery.isFetching ? (
            <span className="rounded-full border border-[var(--line-color)] bg-[var(--bg-secondary)] px-3 py-1 text-xs text-[var(--text-muted)]">
              새로고침 중
            </span>
          ) : null}
        </div>

        {dealsQuery.isPending ? (
          <StatePanel title="불러오는 중" description="백엔드에서 deals 목록을 가져오고 있습니다." />
        ) : null}

        {dealsQuery.isError ? (
          <StatePanel title={`요청 실패 (${dealsQuery.error.status})`} description={dealsQuery.error.message} accent="error" />
        ) : null}

        {dealsQuery.isSuccess && dealsQuery.data.length === 0 ? (
          <StatePanel title="데이터 없음" description="현재 조건에 맞는 할인 게임이 없습니다." />
        ) : null}

        {dealsQuery.isSuccess && dealsQuery.data.length > 0 ? (
          <div className="grid gap-6 xl:grid-cols-2">
            {dealsQuery.data.map((deal) => (
              <article
                key={deal.appId}
                className="overflow-hidden rounded-[32px] border border-[var(--line-color)] bg-[var(--bg-secondary)] shadow-panel backdrop-blur"
              >
                <div className="aspect-[460/215] overflow-hidden bg-slate-200 dark:bg-slate-800">
                  {deal.capsuleImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      alt={deal.name}
                      className="h-full w-full object-cover object-center"
                      src={deal.capsuleImageUrl}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 text-sm text-slate-500 dark:from-slate-800 dark:to-slate-700 dark:text-slate-400">
                      이미지 없음
                    </div>
                  )}
                </div>

                <div className="flex min-w-0 flex-col gap-6 p-6 md:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1 space-y-2">
                      <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">appId {deal.appId}</p>
                      <h3
                        className="overflow-hidden text-2xl font-semibold leading-8 md:text-3xl [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]"
                        title={deal.name}
                      >
                        {deal.name}
                      </h3>
                    </div>
                    <span className="rounded-full bg-ember px-3 py-1.5 text-sm font-semibold text-white">
                      {formatDiscount(deal.discountPercent)}
                    </span>
                  </div>

                  <div className="grid gap-4">
                    <div className="min-w-0 rounded-2xl border border-[var(--line-color)] bg-[var(--bg-elevated)] p-4 md:p-5">
                      <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Final Price</p>
                      <p className="mt-3 min-w-0 text-[clamp(1.6rem,1.2rem+1vw,2.4rem)] font-semibold leading-tight tracking-tight break-words">
                        {formatCurrency(deal.finalPrice)}
                      </p>
                      <p className="mt-2 text-sm font-medium text-[var(--text-muted)]">
                        {formatCompactCurrency(deal.finalPrice)}
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="min-w-0 rounded-2xl border border-[var(--line-color)] bg-[var(--bg-elevated)] p-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Original</p>
                        <p className="mt-3 break-words text-base font-medium leading-7 text-[var(--text-muted)]">
                          {resolvePriceLabel(deal.originalPrice)}
                        </p>
                      </div>

                      <div className="min-w-0 rounded-2xl border border-[var(--line-color)] bg-[var(--bg-elevated)] p-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">Review Score</p>
                        <p className="mt-3 break-words text-base font-medium leading-7">
                          {deal.reviewScoreDescKo ?? deal.reviewScoreDesc ?? "정보 없음"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      className="inline-flex h-12 items-center justify-center rounded-2xl bg-ink px-5 text-sm font-semibold text-white transition hover:bg-[#10253d] dark:bg-white dark:text-ink dark:hover:bg-slate-200"
                      href={`/deals/${deal.appId}`}
                    >
                      상세 보기
                    </Link>
                    <a
                      className="inline-flex h-12 items-center justify-center rounded-2xl border border-[var(--line-color)] px-5 text-sm font-medium text-[var(--text-primary)] transition hover:bg-black/5 dark:hover:bg-white/5"
                      href={deal.steamUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Steam 이동
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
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
      : "border-[var(--line-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)]";

  return (
    <div className={`rounded-[28px] border p-6 shadow-panel ${accentClass}`}>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 opacity-80">{description}</p>
    </div>
  );
}

function clampNumber(value: string, min: number, max?: number) {
  if (value.trim() === "") {
    return undefined;
  }

  const parsed = Number(value);

  if (Number.isNaN(parsed)) {
    return undefined;
  }

  if (max !== undefined) {
    return Math.min(max, Math.max(min, parsed));
  }

  return Math.max(min, parsed);
}

function normalizeString(value: string) {
  const trimmed = value.trim();

  return trimmed === "" ? undefined : trimmed;
}
