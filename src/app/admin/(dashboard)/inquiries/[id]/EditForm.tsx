"use client";

import { useActionState, useState } from "react";
import { MESSAGE_MAX, NAME_MAX, type InquiryFields } from "@/lib/inquiry";
import { updateInquiry } from "../../../actions";

const inputBase =
  "w-full rounded-lg border bg-white px-4 py-3 text-base text-slate-900 outline-none transition focus:ring-2 focus:ring-slate-900/10";

function inputClass(hasError: boolean) {
  return `${inputBase} ${hasError ? "border-red-500" : "border-slate-300 focus:border-slate-900"}`;
}

export default function EditForm({ id, initial }: { id: number; initial: InquiryFields }) {
  const [state, action, pending] = useActionState(updateInquiry.bind(null, id), undefined);
  // 입력값을 state로 들고 있어서 저장 후 React가 폼을 초기화해도
  // 입력한 내용이 예전 값으로 돌아가지 않습니다.
  const [values, setValues] = useState<InquiryFields>(initial);
  // 마지막 저장 이후 고친 내용이 있으면 "저장되었습니다"를 숨김
  const [dirty, setDirty] = useState(false);
  const errors = state && !state.ok ? state.errors ?? {} : {};

  function update<K extends keyof InquiryFields>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    setDirty(true);
  }

  return (
    <form
      action={(formData) => {
        setDirty(false);
        return action(formData);
      }}
      noValidate
      className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="edit-name" label="이름" error={errors.name}>
          <input
            id="edit-name"
            name="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            maxLength={NAME_MAX}
            aria-invalid={!!errors.name}
            className={inputClass(!!errors.name)}
          />
        </Field>
        <Field id="edit-phone" label="전화번호" error={errors.phone}>
          <input
            id="edit-phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            className={inputClass(!!errors.phone)}
          />
        </Field>
      </div>
      <Field id="edit-email" label="이메일" error={errors.email}>
        <input
          id="edit-email"
          name="email"
          type="email"
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          aria-invalid={!!errors.email}
          className={inputClass(!!errors.email)}
        />
      </Field>
      <Field
        id="edit-message"
        label="문의 내용"
        error={errors.message}
        hint={`${values.message.length} / ${MESSAGE_MAX}`}
      >
        <textarea
          id="edit-message"
          name="message"
          rows={8}
          maxLength={MESSAGE_MAX}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          className={`${inputClass(!!errors.message)} resize-y`}
        />
      </Field>

      <div className="flex flex-wrap items-center justify-end gap-4">
        <p role="status" aria-live="polite" className="text-sm">
          {state?.ok && !dirty && <span className="text-emerald-600">저장되었습니다.</span>}
          {state && !state.ok && state.message && (
            <span className="text-red-600">{state.message}</span>
          )}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="h-11 rounded-lg bg-blue-600 px-6 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "저장 중…" : "저장"}
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          {label}
        </label>
        {hint && <span className="text-xs tabular-nums text-slate-400">{hint}</span>}
      </div>
      {children}
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
