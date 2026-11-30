import { desc, ilike, or } from "drizzle-orm";
import Link from "next/link";
import { Suspense } from "react";
import { db, inquiries } from "@/db";
import { formatDateTime } from "@/lib/format";

export default function AdminInquiriesPage({ searchParams }: PageProps<"/admin">) {
  return (
    <>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-black tracking-tight text-slate-900">접수된 문의</h1>
        <p className="text-sm text-slate-500">홈페이지 문의 폼으로 들어온 내용입니다. 최근 순으로 보입니다.</p>
      </div>
      <Suspense fallback={<ListSkeleton />}>
        <InquiryList searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function InquiryList({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim().slice(0, 100) : "";
  // LIKE 특수문자(% _ \)는 글자 그대로 찾도록 이스케이프
  const pattern = `%${query.replace(/[\\%_]/g, "\\$&")}%`;

  const rows = await db
    .select()
    .from(inquiries)
    .where(
      query
        ? or(
            ilike(inquiries.name, pattern),
            ilike(inquiries.email, pattern),
            ilike(inquiries.phone, pattern),
            ilike(inquiries.message, pattern),
          )
        : undefined,
    )
    .orderBy(desc(inquiries.createdAt));

  return (
    <div className="flex flex-col gap-4">
      <form role="search" className="flex gap-2">
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="이름, 이메일, 전화번호, 내용으로 찾기"
          aria-label="문의 검색"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
        />
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-700"
        >
          검색
        </button>
      </form>

      <p className="text-sm text-slate-500">
        {query ? `"${query}" 검색 결과 ` : "전체 "}
        <strong className="text-slate-900">{rows.length}</strong>건
        {query && (
          <Link href="/admin" className="ml-3 text-blue-600 hover:underline">
            검색 지우기
          </Link>
        )}
      </p>

      {rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
          {query ? "검색 결과가 없습니다." : "아직 접수된 문의가 없습니다."}
        </div>
      ) : (
        <ul className="flex flex-col divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {rows.map((row) => (
            <li key={row.id}>
              <Link
                href={`/admin/inquiries/${row.id}`}
                className="flex flex-col gap-1.5 px-5 py-4 transition hover:bg-slate-50"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="font-semibold text-slate-900">{row.name}</span>
                  <time className="text-xs tabular-nums text-slate-400" dateTime={row.createdAt.toISOString()}>
                    {formatDateTime(row.createdAt)}
                  </time>
                </div>
                <div className="flex flex-wrap gap-x-4 text-sm text-slate-500">
                  <span className="tabular-nums">{row.phone}</span>
                  <span className="break-all">{row.email}</span>
                </div>
                <p className="line-clamp-2 text-sm text-slate-700">{row.message}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ListSkeleton() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true" aria-label="불러오는 중">
      <div className="h-10 animate-pulse rounded-lg bg-slate-200" />
      <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
    </div>
  );
}
