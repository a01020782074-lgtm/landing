"use server";

import { after } from "next/server";
import { db, inquiries } from "@/db";
import { notifyNewInquiry } from "@/lib/notify";
import { validateInquiry, type InquiryErrors, type InquiryFields } from "@/lib/inquiry";

export type SubmitInquiryResult =
  | { ok: true }
  | { ok: false; errors?: InquiryErrors; message?: string };

// 누구나 보낼 수 있는 공개 문의 폼이라 로그인 검사는 없고,
// 서버 액션은 POST로 직접 호출될 수 있으므로 입력값을 서버에서 다시 검사합니다.
export async function submitInquiry(input: unknown): Promise<SubmitInquiryResult> {
  const raw = (input ?? {}) as Record<string, unknown>;
  const values: InquiryFields = {
    name: typeof raw.name === "string" ? raw.name : "",
    email: typeof raw.email === "string" ? raw.email : "",
    phone: typeof raw.phone === "string" ? raw.phone : "",
    message: typeof raw.message === "string" ? raw.message : "",
  };

  const errors = validateInquiry(values);
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  try {
    const [saved] = await db
      .insert(inquiries)
      .values({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        message: values.message.trim(),
      })
      .returning();

    // 응답을 먼저 돌려준 뒤 알림 메일을 보냅니다. 메일이 실패해도 접수는 성공으로 처리합니다.
    after(() =>
      notifyNewInquiry(saved).catch((err) =>
        console.error("[submitInquiry] notification email failed", err),
      ),
    );
    return { ok: true };
  } catch (err) {
    console.error("[submitInquiry] insert failed", err);
    return {
      ok: false,
      message: "문의 접수 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }
}
