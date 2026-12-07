"use client";

import { useState, useTransition } from "react";
import { NOTE_MAX } from "@/lib/inquiry";
import { addNote } from "../../../actions";

export default function NoteForm({ inquiryId }: { inquiryId: number }) {
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    setError(null);
    startTransition(async () => {
      const result = await addNote(inquiryId, body);
      // 실패하면 입력한 내용을 그대로 남겨 두고, 성공했을 때만 비움
      if (result.ok) setBody("");
      else setError(result.message);
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <label htmlFor="note-body" className="text-sm font-medium text-slate-700">
          새 메모
        </label>
        <span className="text-xs tabular-nums text-slate-400">
          {body.length} / {NOTE_MAX}
        </span>
      </div>
      <textarea
        id="note-body"
        rows={3}
        maxLength={NOTE_MAX}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="통화 내용, 처리 상황 등을 남겨 두세요."
        aria-invalid={!!error}
        className={`w-full resize-y rounded-lg border bg-white px-4 py-3 text-base text-slate-900 outline-none transition focus:ring-2 focus:ring-slate-900/10 ${
          error ? "border-red-500" : "border-slate-300 focus:border-slate-900"
        }`}
      />
      <div className="flex flex-wrap items-center justify-end gap-4">
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={pending || !body.trim()}
          className="h-10 rounded-lg bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "추가 중…" : "메모 추가"}
        </button>
      </div>
    </form>
  );
}
