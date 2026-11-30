"use client";

import { useState, useTransition } from "react";
import { deleteInquiry } from "../../../actions";

export default function DeleteButton({ id, name }: { id: number; name: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleClick() {
    if (!window.confirm(`${name}님의 문의를 삭제할까요? 삭제하면 되돌릴 수 없습니다.`)) return;
    setError(null);
    startTransition(async () => {
      // 성공하면 서버에서 목록으로 이동시키므로 결과는 실패일 때만 돌아옵니다.
      const result = await deleteInquiry(id);
      if (result && !result.ok) setError(result.message);
    });
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        className="h-10 rounded-lg border border-red-200 px-4 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "삭제 중…" : "삭제"}
      </button>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
