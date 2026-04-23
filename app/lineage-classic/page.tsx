export default function LineageClassicPage() {
  const servers = [
    { name: "켄라우헬", status: "시세 수집 준비", detail: "아덴, 소모품, 주요 장비 지표 연결 예정" },
    { name: "데포로쥬", status: "거래량 모델 구성", detail: "급등락 알림과 일간 비교 테이블 준비 중" },
    { name: "군터", status: "대시보드 UI 설계", detail: "서버별 가격 흐름을 카드와 차트로 표시 예정" },
  ];

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-6 py-10 md:px-10">
      <section className="relative overflow-hidden rounded-[36px] border border-[var(--line-color)] bg-[var(--bg-secondary)] px-8 py-12 shadow-panel backdrop-blur md:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(124,226,195,0.18),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(255,140,105,0.16),transparent_24%)]" />
        <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_360px]">
          <div className="space-y-6">
            <p className="inline-flex w-fit rounded-full border border-[var(--line-color)] bg-black/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-mint dark:bg-white/5">
              Coming Soon
            </p>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">리니지 클래식 서버별 시세 대시보드</h1>
              <p className="max-w-2xl text-base leading-7 text-[var(--text-muted)]">
                실제 서비스 메뉴로 분리했습니다. 이후에는 서버별 가격, 거래량, 급등락, 즐겨찾기 품목을 이 페이지에
                단계적으로 붙이면 됩니다.
              </p>
            </div>
          </div>

          <div className="rounded-[28px] border border-[var(--line-color)] bg-black/5 p-6 dark:bg-white/5">
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">Launch Scope</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-[var(--text-muted)]">
              <li>서버별 아덴 시세 비교</li>
              <li>주요 장비 기준가 추적</li>
              <li>일간 변동률 및 급등락 하이라이트</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {servers.map((server) => (
          <article
            key={server.name}
            className="rounded-[30px] border border-[var(--line-color)] bg-[var(--bg-secondary)] p-8 shadow-panel backdrop-blur"
          >
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--text-muted)]">Classic Server</p>
            <h2 className="mt-4 text-3xl font-semibold">{server.name}</h2>
            <p className="mt-3 text-base font-medium text-mint">{server.status}</p>
            <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">{server.detail}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

