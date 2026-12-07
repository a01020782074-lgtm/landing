import { asc, eq } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { db, inquiries, inquiryNotes } from "@/db";
import { formatDateTime } from "@/lib/format";
import DeleteButton from "./DeleteButton";
import EditForm from "./EditForm";
import NoteDeleteButton from "./NoteDeleteButton";
import NoteForm from "./NoteForm";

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

  const [[row], notes] = await Promise.all([
    db.select().from(inquiries).where(eq(inquiries.id, inquiryId)).limit(1),
    db
      .select()
      .from(inquiryNotes)
      .where(eq(inquiryNotes.inquiryId, inquiryId))
      .orderBy(asc(inquiryNotes.createdAt), asc(inquiryNotes.id)),
  ]);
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
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-bold text-slate-900">
          메모 <span className="text-sm font-medium text-slate-400">{notes.length}</span>
        </h2>
        {notes.length === 0 ? (
          <p className="text-sm text-slate-500">아직 남긴 메모가 없습니다.</p>
        ) : (
          <ul className="flex flex-col divide-y divide-slate-100">
            {notes.map((note) => (
              <li key={note.id} className="flex items-start justify-between gap-4 py-3">
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="whitespace-pre-wrap break-words text-sm text-slate-800">
                    {note.body}
                  </p>
                  <time
                    dateTime={note.createdAt.toISOString()}
                    className="text-xs text-slate-400"
                  >
                    {formatDateTime(note.createdAt)}
                  </time>
                </div>
                <NoteDeleteButton id={note.id} />
              </li>
            ))}
          </ul>
        )}
        <NoteForm inquiryId={row.id} />
      </section>
    </div>
  );
}
