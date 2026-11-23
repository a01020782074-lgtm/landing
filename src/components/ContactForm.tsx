"use client";

import { useState, useTransition, type FormEvent } from "react";
import { submitInquiry } from "@/app/actions";
import {
  MESSAGE_MAX,
  NAME_MAX,
  validateInquiry,
  type InquiryErrors as Errors,
  type InquiryFields as Fields,
} from "@/lib/inquiry";

const EMPTY: Fields = { name: "", email: "", phone: "", message: "" };

function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.startsWith("02")) {
    if (d.length <= 2) return d;
    if (d.length <= 5) return `${d.slice(0, 2)}-${d.slice(2)}`;
    if (d.length <= 9) return `${d.slice(0, 2)}-${d.slice(2, 5)}-${d.slice(5)}`;
    return `${d.slice(0, 2)}-${d.slice(2, 6)}-${d.slice(6, 10)}`;
  }
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)}-${d.slice(3)}`;
  if (d.length <= 10) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
}

const inputBase =
  "w-full rounded-lg border bg-white px-4 py-3 text-base text-zinc-900 placeholder:text-zinc-400 outline-none transition focus:ring-2 focus:ring-zinc-900/10 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:ring-white/20";

function inputClass(hasError: boolean) {
  return `${inputBase} ${
    hasError
      ? "border-red-500 focus:border-red-500"
      : "border-zinc-300 focus:border-zinc-900 dark:border-zinc-700 dark:focus:border-zinc-300"
  }`;
}

export default function ContactForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function update<K extends keyof Fields>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function showErrors(next: Errors) {
    setErrors(next);
    const firstError = Object.keys(next)[0];
    if (firstError) document.getElementById(`contact-${firstError}`)?.focus();
    return !!firstError;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isPending) return;
    setServerError(null);
    if (showErrors(validateInquiry(values))) return;

    startTransition(async () => {
      try {
        const result = await submitInquiry(values);
        if (result.ok) {
          setSubmitted(true);
          return;
        }
        if (result.errors) showErrors(result.errors);
        if (result.message) setServerError(result.message);
      } catch {
        setServerError("네트워크 오류로 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.");
      }
    });
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-2xl border border-zinc-200 bg-white p-10 text-center dark:border-zinc-800 dark:bg-zinc-950"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
          ✓
        </div>
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          문의가 접수되었습니다
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400">
          {values.name}님, 남겨주신 연락처로 빠르게 답변드리겠습니다.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(EMPTY);
            setSubmitted(false);
          }}
          className="mt-2 rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
        >
          새 문의 작성
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-10 dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="contact-name" label="이름" error={errors.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={NAME_MAX}
            placeholder="홍길동"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={inputClass(!!errors.name)}
          />
        </Field>

        <Field id="contact-phone" label="전화번호" error={errors.phone}>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="010-1234-5678"
            value={values.phone}
            onChange={(e) => update("phone", formatPhone(e.target.value))}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            className={inputClass(!!errors.phone)}
          />
        </Field>
      </div>

      <Field id="contact-email" label="이메일" error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="example@email.com"
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={inputClass(!!errors.email)}
        />
      </Field>

      <Field
        id="contact-message"
        label="문의 내용"
        error={errors.message}
        hint={`${values.message.length} / ${MESSAGE_MAX}`}
      >
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          maxLength={MESSAGE_MAX}
          placeholder="문의하실 내용을 자유롭게 작성해 주세요."
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${inputClass(!!errors.message)} resize-y`}
        />
      </Field>

      {serverError && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-400"
        >
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        aria-busy={isPending}
        className="h-12 rounded-lg bg-zinc-900 text-base font-semibold text-white transition hover:bg-zinc-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {isPending ? "접수 중…" : "문의하기"}
      </button>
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
        <label
          htmlFor={id}
          className="text-sm font-medium text-zinc-800 dark:text-zinc-200"
        >
          {label} <span className="text-red-500">*</span>
        </label>
        {hint && <span className="text-xs text-zinc-400">{hint}</span>}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
