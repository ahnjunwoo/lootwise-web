import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-6 py-10 md:px-10">
      <section className="relative overflow-hidden rounded-[36px] border border-white/10 bg-ink px-8 py-12 text-white shadow-panel dark:border-white/10 dark:bg-[#08111f] md:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(124,226,195,0.22),transparent_28%),radial-gradient(circle_at_75%_20%,rgba(255,140,105,0.22),transparent_22%)]" />
        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_360px] lg:items-end">
          <div className="space-y-6">
            <p className="inline-flex w-fit rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-mint">
              Lootwise Service Preview
            </p>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                게임 할인 탐색과
                <br />
                서버별 시세 추적을 한 서비스로 묶습니다.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-300">
                메뉴를 나눠서 Steam deals와 Lineage Classic 시장 화면을 각각 독립된 서비스 페이지처럼 구성했습니다.
                지금부터는 기능별 화면을 확장해도 한 페이지에 밀집되지 않습니다.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                className="inline-flex h-12 items-center rounded-2xl bg-mint px-5 text-sm font-semibold text-ink transition hover:bg-[#9af0d4]"
                href="/steam"
              >
                Steam Deals 보기
              </Link>
              <Link
                className="inline-flex h-12 items-center rounded-2xl border border-white/10 bg-white/5 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
                href="/lineage-classic"
              >
                Lineage Classic 예정 화면
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.18em] text-slate-300">Sections</p>
              <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
                <p className="text-lg font-semibold">Steam Deals</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">대형 카드 레이아웃, 상세 이동, API 검증 콘솔</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
                <p className="text-lg font-semibold">Lineage Classic</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">서버별 시세 보드, 거래량 지표, 급등락 모니터 준비</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Link
          className="rounded-[32px] border border-[var(--line-color)] bg-[var(--bg-secondary)] p-8 shadow-panel backdrop-blur transition hover:-translate-y-0.5"
          href="/steam"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">Menu 01</p>
          <h2 className="mt-4 text-3xl font-semibold">Steam Top Deals</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--text-muted)]">
            더 큰 카드와 넓은 타이포로 할인율, 가격, 리뷰 상태를 한 번에 읽을 수 있게 분리한 화면입니다.
          </p>
        </Link>

        <Link
          className="rounded-[32px] border border-[var(--line-color)] bg-[var(--bg-secondary)] p-8 shadow-panel backdrop-blur transition hover:-translate-y-0.5"
          href="/lineage-classic"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--text-muted)]">Menu 02</p>
          <h2 className="mt-4 text-3xl font-semibold">Lineage Classic Market</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--text-muted)]">
            서비스 배너가 아니라 실제 메뉴 페이지로 분리해서 서버별 시세 영역을 단계적으로 붙일 준비를 마친 상태입니다.
          </p>
        </Link>
      </section>
    </main>
  );
}
