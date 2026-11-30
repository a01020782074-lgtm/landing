import { eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { db, inquiries } from "@/db";
import { formatDateTime } from "@/lib/format";
import DeleteButton from "./DeleteButton";
import EditForm from "./EditForm";

export default function InquiryDetailPage({ params }: PageProps<"/admin/inquiries/[id]">) {
  return (
    <>
      <Link href="/admin" className="text-sm text-slate-500 hover:text-slate-900">
        ← 문의 목록
      </Link>
      <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-slate-200" />}>
        <InquiryDetail params={params} />
      </Suspense>
    </>
  );
}

async function InquiryDetail({ params }: { params: PageProps<"/admin/inquiries/[id]">["params"] }) {
  const { id } = await params;
  const inquiryId = Number(id);
  if (!Number.isInteger(inquiryId) || inquiryId <= 0) notFound();

  const [row] = await db.select().from(inquiries).where(eq(inquiries.id, inquiryId)).limit(1);
  if (!row) notFound();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            {row.name}님의 문의
          </h1>
          <p className="text-sm text-slate-500">
            #{row.id} · 접수{" "}
            <time dateTime={row.createdAt.toISOString()}>{formatDateTime(row.createdAt)}</time>
          </p>
        </div>
        <DeleteButton id={row.id} name={row.name} />
      </div>
      <EditForm
        id={row.id}
        initial={{ name: row.name, email: row.email, phone: row.phone, message: row.message }}
      />
    </div>
  );
}
