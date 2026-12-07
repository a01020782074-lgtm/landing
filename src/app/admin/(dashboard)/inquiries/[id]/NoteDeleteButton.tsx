"use client";

import { useState, useTransition } from "react";
import { deleteNote } from "../../../actions";

export default function NoteDeleteButton({ id }: { id: number }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleClick() {
    if (!window.confirm("이 메모를 삭제할까요? 삭제하면 되돌릴 수 없습니다.")) return;
    setError(null);
    startTransition(async () => {
      const result = await deleteNote(id);
      if (!result.ok) setError(result.message);
    });
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        className="text-xs font-medium text-slate-400 transition hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "삭제 중…" : "삭제"}
      </button>
      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
