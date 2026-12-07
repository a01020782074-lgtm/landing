"use server";

import { eq } from "drizzle-orm";
import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { db, inquiries, inquiryNotes } from "@/db";
import {
  NOTE_MAX,
  validateInquiry,
  type InquiryErrors,
  type InquiryFields,
} from "@/lib/inquiry";

// 주의: 관리자 화면에 로그인이 없어서 주소를 아는 사람은 누구나 문의를 보고
// 고치고 지울 수 있습니다. 서버 액션도 POST로 직접 호출할 수 있습니다.

function parseId(value: unknown) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export type UpdateInquiryState =
  | { ok: true; savedAt: number }
  | { ok: false; errors?: InquiryErrors; message?: string }
  | undefined;

export async function updateInquiry(
  id: number,
  _prev: UpdateInquiryState,
  formData: FormData,
): Promise<UpdateInquiryState> {
  const inquiryId = parseId(id);
  if (!inquiryId) return { ok: false, message: "잘못된 문의 번호입니다." };

  const field = (key: string) => {
    const v = formData.get(key);
    return typeof v === "string" ? v : "";
  };
  const values: InquiryFields = {
    name: field("name"),
    email: field("email"),
    phone: field("phone"),
    message: field("message"),
  };
  const errors = validateInquiry(values);
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  try {
    const updated = await db
      .update(inquiries)
      .set({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        message: values.message.trim(),
      })
      .where(eq(inquiries.id, inquiryId))
      .returning({ id: inquiries.id });
    if (updated.length === 0) return { ok: false, message: "이미 삭제된 문의입니다." };
    // 제목 등 서버에서 그린 부분도 새 값으로 다시 그림
    refresh();
    return { ok: true, savedAt: Date.now() };
  } catch (err) {
    console.error("[updateInquiry] failed", err);
    return { ok: false, message: "저장 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요." };
  }
}

export async function deleteInquiry(id: number) {
  const inquiryId = parseId(id);
  if (!inquiryId) return { ok: false as const, message: "잘못된 문의 번호입니다." };
  try {
    await db.delete(inquiries).where(eq(inquiries.id, inquiryId));
  } catch (err) {
    console.error("[deleteInquiry] failed", err);
    return { ok: false as const, message: "삭제 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요." };
  }
  redirect("/admin");
}

export type NoteResult = { ok: true } | { ok: false; message: string };

// 외래키 위반(23503): 메모를 쓰는 사이 문의가 삭제된 경우
function isForeignKeyViolation(err: unknown) {
  const e = err as { code?: string; cause?: { code?: string } } | null;
  return e?.code === "23503" || e?.cause?.code === "23503";
}

export async function addNote(inquiryId: number, body: unknown): Promise<NoteResult> {
  const id = parseId(inquiryId);
  if (!id) return { ok: false, message: "잘못된 문의 번호입니다." };
  const text = typeof body === "string" ? body.trim() : "";
  if (!text) return { ok: false, message: "메모 내용을 입력해 주세요." };
  if (text.length > NOTE_MAX)
    return { ok: false, message: `메모는 ${NOTE_MAX}자 이내로 입력해 주세요.` };

  try {
    await db.insert(inquiryNotes).values({ inquiryId: id, body: text });
  } catch (err) {
    if (isForeignKeyViolation(err)) return { ok: false, message: "이미 삭제된 문의입니다." };
    console.error("[addNote] failed", err);
    return { ok: false, message: "메모 저장 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요." };
  }
  refresh();
  return { ok: true };
}

export async function deleteNote(noteId: number): Promise<NoteResult> {
  const id = parseId(noteId);
  if (!id) return { ok: false, message: "잘못된 메모 번호입니다." };
  try {
    await db.delete(inquiryNotes).where(eq(inquiryNotes.id, id));
  } catch (err) {
    console.error("[deleteNote] failed", err);
    return { ok: false, message: "메모 삭제 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요." };
  }
  // 이미 지워진 메모여도 목록을 새로 그리면 사라지므로 성공으로 처리
  refresh();
  return { ok: true };
}
