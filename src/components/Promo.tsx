const NAV = [
  ["서비스", "#services"],
  ["진행 과정", "#process"],
  ["사무실", "#office"],
];

const SERVICES = [
  {
    icon: "📒",
    title: "월 기장 대행",
    desc: "영수증만 보내주세요. 장부 작성부터 결산까지 세무사가 직접 챙깁니다.",
    bg: "bg-blue-50",
    big: true,
    chips: ["복식부기", "월별 손익 리포트", "증빙 관리"],
  },
  {
    icon: "🧾",
    title: "부가세 신고",
    desc: "매입·매출 정리부터 신고·납부까지.",
    bg: "bg-emerald-50",
  },
  {
    icon: "💼",
    title: "종합소득세",
    desc: "놓치기 쉬운 공제·감면까지 꼼꼼하게.",
    bg: "bg-amber-50",
  },
  {
    icon: "🏢",
    title: "법인세 · 결산",
    desc: "법인 설립부터 결산·신고까지 한 번에.",
    bg: "bg-violet-50",
  },
  {
    icon: "👥",
    title: "급여 · 4대보험",
    desc: "원천세 신고와 직원 급여 업무 대행.",
    bg: "bg-sky-50",
  },
];

const STEPS = [
  ["무료 상담", "업종과 매출 규모를 듣고 꼭 필요한 서비스만 제안드려요."],
  ["자료 연동", "홈택스·카드·계좌를 연동하면 증빙이 자동으로 모입니다."],
  ["매월 기장", "담당 세무사가 장부를 정리하고 월별 리포트를 보내드려요."],
  ["신고 · 절세", "신고 기한 전에 미리 안내하고, 절세 포인트를 챙겨 신고합니다."],
];

const CALENDAR = [
  ["매월 10일", "원천세 신고"],
  ["1월 · 7월", "부가가치세 확정신고"],
  ["3월", "법인세 신고 (12월 결산법인)"],
  ["5월", "종합소득세 신고"],
];

const REVIEWS = [
  { text: "영수증 사진만 보내면 끝이라 본업에만 집중할 수 있어요.", who: "카페 운영 · 3년차" },
  { text: "종소세 환급까지 챙겨주셔서 기장료가 아깝지 않았습니다.", who: "프리랜서 디자이너" },
  { text: "법인 전환 때 하나하나 설명해 주셔서 든든했어요.", who: "온라인 쇼핑몰 대표" },
];

const MARQUEE = ["월 기장 대행", "부가세 신고", "종합소득세", "법인세", "4대보험", "창업 세무 상담", "절세 컨설팅"];

function DashboardMock() {
  return (
    <div className="relative w-full rounded-[2rem] bg-white p-6 shadow-2xl shadow-blue-200/60 ring-1 ring-slate-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-slate-400">이번 달 리포트</p>
          <p className="text-lg font-black text-slate-900">11월 손익 요약</p>
        </div>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
          정리 완료
        </span>
      </div>

      <div className="mt-6 flex h-32 items-end gap-2" aria-hidden>
        {[40, 55, 48, 70, 62, 85, 78, 92].map((h, i) => (
          <div
            key={i}
            className={`flex-1 rounded-t-lg ${i === 7 ? "bg-blue-500" : "bg-blue-100"}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-slate-50 p-4">
          <dt className="text-xs text-slate-500">매출</dt>
          <dd className="text-lg font-black text-slate-900">₩ 18,420,000</dd>
        </div>
        <div className="rounded-2xl bg-blue-50 p-4">
          <dt className="text-xs text-blue-600">예상 절세액</dt>
          <dd className="text-lg font-black text-blue-600">₩ 1,280,000</dd>
        </div>
      </dl>
      <p className="mt-3 text-center text-[11px] text-slate-400">* 예시 화면입니다</p>
    </div>
  );
}

function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold tracking-widest text-blue-600">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-black tracking-tight text-slate-900 break-keep sm:text-5xl">{title}</h2>
      {sub && <p className="max-w-xl text-slate-500 break-keep">{sub}</p>}
    </div>
  );
}

export default function Promo() {
  return (
    <>
      {/* Nav */}
      <header className="sticky top-3 z-50 px-4">
        <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/60 bg-white/70 py-2 pr-2 pl-5 shadow-lg shadow-blue-200/40 backdrop-blur-xl">
          <a href="#" className="text-lg font-black tracking-tight text-slate-900">
            온장부<span className="text-blue-500"> 세무회계</span>
          </a>
          <div className="hidden gap-1 sm:flex">
            {NAV.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-600"
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            무료 상담
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-blue-200/50 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute top-24 -right-32 h-[26rem] w-[26rem] rounded-full bg-emerald-200/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pt-16 pb-24 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
          <div className="flex flex-col items-center gap-7 text-center lg:items-start lg:text-left">
            <span className="flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-semibold text-blue-600 shadow-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              신규 고객 첫 달 기장료 무료
            </span>
            <h1 className="text-4xl leading-[1.15] font-black tracking-tight text-slate-900 break-keep sm:text-6xl">
              세금 걱정은 맡기고
              <br />
              <span className="relative inline-block text-blue-600">
                사업에만 집중
                <svg aria-hidden viewBox="0 0 200 20" className="absolute -bottom-2 left-0 w-full" preserveAspectRatio="none">
                  <path d="M2 14 Q 50 2 100 12 T 198 8" stroke="#6ee7b7" strokeWidth="6" fill="none" strokeLinecap="round" />
                </svg>
              </span>
              하세요
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-slate-600 break-keep">
              영수증 정리부터 신고·절세까지. 담당 세무사가 사장님의 장부를
              매달 직접 관리해 드립니다.
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="#contact"
                className="flex h-14 items-center justify-center gap-2 rounded-full bg-blue-600 px-8 font-bold text-white shadow-lg shadow-blue-300 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                무료 상담 신청 →
              </a>
              <a
                href="#services"
                className="flex h-14 items-center justify-center rounded-full border border-slate-200 bg-white px-8 font-bold text-slate-800 transition hover:-translate-y-0.5 hover:border-slate-300"
              >
                서비스 둘러보기
              </a>
            </div>
            <dl className="mt-2 flex gap-8 text-left">
              {[
                ["1,200+", "기장 고객사"],
                ["98%", "재계약률"],
                ["15년", "세무 경력"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-2xl font-black text-slate-900">{n}</dd>
                  <dd className="text-xs text-slate-500">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="animate-float">
              <DashboardMock />
            </div>
            <span className="absolute -top-8 -left-2 -rotate-6 rounded-2xl bg-white px-4 py-2 text-sm font-bold text-slate-800 shadow-xl sm:-left-8">
              📸 영수증 찍어서 전송
            </span>
            <span className="absolute -right-2 -bottom-5 rotate-3 rounded-2xl bg-emerald-400 px-4 py-2 text-sm font-bold text-slate-900 shadow-xl sm:-right-6">
              ✅ 신고 기한 자동 알림
            </span>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden bg-blue-600 py-4 text-white">
        <div className="flex w-max animate-marquee gap-10 text-lg font-bold whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t} <span aria-hidden className="text-emerald-300">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Services (bento) */}
      <section id="services" className="scroll-mt-24">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-24 sm:px-6">
          <SectionTitle
            eyebrow="SERVICE"
            title="사업에 필요한 세무, 한 곳에서"
            sub="개인사업자부터 법인까지, 업종에 맞춰 꼭 필요한 것만 챙깁니다."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <li
                key={s.title}
                className={`group flex flex-col justify-between gap-8 rounded-[2rem] p-7 ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-xl ${s.bg} ${
                  s.big ? "sm:col-span-2 sm:row-span-2" : ""
                }`}
              >
                <span
                  aria-hidden
                  className={`flex items-center justify-center rounded-2xl bg-white shadow-sm transition group-hover:rotate-6 ${
                    s.big ? "h-20 w-20 text-5xl" : "h-14 w-14 text-3xl"
                  }`}
                >
                  {s.icon}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className={`font-black text-slate-900 ${s.big ? "text-3xl" : "text-xl"}`}>{s.title}</h3>
                  <p className="text-slate-600 break-keep">{s.desc}</p>
                  {s.chips && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.chips.map((c) => (
                        <span key={c} className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700">
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="scroll-mt-24 px-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 rounded-[2.5rem] bg-white px-6 py-16 shadow-sm ring-1 ring-slate-100 sm:px-12">
          <SectionTitle eyebrow="PROCESS" title="시작은 이렇게 간단해요" />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="flex flex-col gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-lg font-black text-white">
                  {i + 1}
                </span>
                <h3 className="text-lg font-black text-slate-900">{t}</h3>
                <p className="text-sm text-slate-600 break-keep">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tax calendar */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-24 sm:px-6">
        <div className="flex flex-col gap-10">
          <SectionTitle eyebrow="CALENDAR" title="놓치기 쉬운 신고 일정" sub="기한 전에 먼저 연락드려요." />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CALENDAR.map(([when, what]) => (
              <li key={what} className="flex flex-col gap-1 rounded-3xl bg-emerald-50 p-6 ring-1 ring-emerald-100">
                <span className="text-sm font-bold text-emerald-700">{when}</span>
                <span className="font-bold text-slate-900 break-keep">{what}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6">
        <div className="flex flex-col gap-12">
          <SectionTitle eyebrow="REVIEW" title="함께하는 사장님들 이야기" />
          <ul className="grid gap-4 md:grid-cols-3">
            {REVIEWS.map((r, i) => (
              <li
                key={r.who}
                className={`flex flex-col gap-4 rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-slate-100 ${
                  i === 1 ? "md:-translate-y-4" : ""
                }`}
              >
                <span className="text-amber-400" aria-label="별점 5점">
                  ★★★★★
                </span>
                <p className="text-lg font-medium text-slate-800 break-keep">&ldquo;{r.text}&rdquo;</p>
                <p className="text-sm text-slate-500">— {r.who}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Office info */}
      <section id="office" className="scroll-mt-24 px-4 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-4 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-sky-500 p-8 text-white sm:grid-cols-3 sm:p-12">
          {[
            ["📍", "사무실", "서울시 OO구 OO로 123, 5층"],
            ["🕘", "상담 시간", "평일 09:00 – 18:00 · 주말 예약 상담"],
            ["💬", "비대면 상담", "전화 · 카카오톡 · 화상 상담 가능"],
          ].map(([icon, t, d]) => (
            <div key={t} className="flex flex-col gap-2 rounded-3xl bg-white/15 p-6 backdrop-blur">
              <span className="text-3xl" aria-hidden>
                {icon}
              </span>
              <h3 className="text-xl font-black">{t}</h3>
              <p className="text-blue-50 break-keep">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
