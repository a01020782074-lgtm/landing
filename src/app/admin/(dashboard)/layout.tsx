import Link from "next/link";

export default function DashboardLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4">
          <Link href="/admin" className="text-sm font-bold text-slate-900">
            온장부 <span className="text-blue-600">세무회계</span>
            <span className="ml-2 rounded bg-slate-900 px-1.5 py-0.5 text-[11px] font-semibold text-white">
              관리자
            </span>
          </Link>
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-900">
            홈페이지
          </Link>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8">
        {children}
      </main>
    </>
  );
}
