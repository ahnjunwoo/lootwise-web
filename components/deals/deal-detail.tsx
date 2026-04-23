"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { getDealDetail } from "@/lib/api/deals";
import { ApiClientError } from "@/lib/api/fetcher";
import type { DealDetail } from "@/lib/types";
import { formatCurrency, formatDiscount, resolvePriceLabel } from "@/lib/utils/format";

export function DealDetailView({ appId }: { appId: string }) {
  const parsedAppId = Number(appId);
  const enabled = Number.isInteger(parsedAppId) && parsedAppId > 0;

  const dealQuery = useQuery<DealDetail, ApiClientError>({
    enabled,
    queryKey: ["deal", parsedAppId],
    queryFn: () => getDealDetail(parsedAppId),
  });

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-6 py-10 md:px-10">
      <div className="flex items-center justify-between">
        <Link className="inline-flex h-11 items-center rounded-2xl border border-line bg-white/70 px-4 text-sm font-medium text-slate-700" href="/steam">
          목록으로
        </Link>
        <p className="text-sm text-slate-500">GET /api/v1/deals/{appId}</p>
      </div>

      {!enabled ? (
        <DetailPanel title="잘못된 appId" description="상세 페이지 경로에 올바른 숫자 appId가 필요합니다." accent="error" />
      ) : null}

      {enabled && dealQuery.isPending ? (
        <DetailPanel title="불러오는 중" description="선택한 게임의 deal 상세 정보를 가져오고 있습니다." />
      ) : null}

      {enabled && dealQuery.isError ? (
        <DetailPanel title={`요청 실패 (${dealQuery.error.status})`} description={dealQuery.error.message} accent="error" />
      ) : null}

      {enabled && dealQuery.isSuccess ? (
        <section className="overflow-hidden rounded-[32px] border border-line bg-white/80 shadow-panel backdrop-blur">
          <div className="grid gap-0 md:grid-cols-[1.2fr_1fr]">
            <div className="bg-slate-200">
              {dealQuery.data.capsuleImageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt={dealQuery.data.name} className="h-full w-full object-cover" src={dealQuery.data.capsuleImageUrl} />
              ) : (
                <div className="flex min-h-[280px] items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 text-sm text-slate-500">
                  이미지 없음
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between gap-8 p-8">
              <div className="space-y-5">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Deal Detail</p>
                  <h1 className="text-4xl font-semibold tracking-tight text-slate-950">{dealQuery.data.name}</h1>
                  <p className="text-sm text-slate-500">appId {dealQuery.data.appId}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-ember px-3 py-1.5 text-sm font-semibold text-white">
                    {formatDiscount(dealQuery.data.discountPercent)}
                  </span>
                  <span className="rounded-full border border-line bg-slate-50 px-3 py-1.5 text-sm text-slate-700">
                    {dealQuery.data.reviewScoreDescKo ?? dealQuery.data.reviewScoreDesc ?? "리뷰 정보 없음"}
                  </span>
                </div>

                <dl className="grid gap-4 rounded-[28px] bg-slate-50 p-5">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.18em] text-slate-500">Final Price</dt>
                    <dd className="mt-2 text-3xl font-semibold text-slate-950">{formatCurrency(dealQuery.data.finalPrice)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.18em] text-slate-500">Original Price</dt>
                    <dd className="mt-2 text-base font-medium text-slate-700">{resolvePriceLabel(dealQuery.data.originalPrice)}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex gap-3">
                <a
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-2xl bg-ink px-4 text-sm font-semibold text-white transition hover:bg-[#10253d]"
                  href={dealQuery.data.steamUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Steam 페이지 열기
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}

function DetailPanel({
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
      ? "border-rose-200 bg-rose-50 text-rose-900"
      : "border-line bg-white/80 text-slate-800";

  return (
    <section className={`rounded-[28px] border p-6 shadow-panel ${accentClass}`}>
      <h1 className="text-xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm leading-6 opacity-80">{description}</p>
    </section>
  );
}
