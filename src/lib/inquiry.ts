// 문의 폼 입력값과 검사 규칙. 브라우저(폼)와 서버(서버 액션)가 함께 사용합니다.

export type InquiryFields = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryFields, string>>;

export const NAME_MAX = 50;
export const EMAIL_MAX = 255;
export const MESSAGE_MAX = 1000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^0\d{1,2}-?\d{3,4}-?\d{4}$/;

export function validateInquiry(values: InquiryFields): InquiryErrors {
  const errors: InquiryErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();

  if (!name) errors.name = "이름을 입력해 주세요.";
  else if (name.length > NAME_MAX) errors.name = `이름은 ${NAME_MAX}자 이내로 입력해 주세요.`;

  if (!email) errors.email = "이메일을 입력해 주세요.";
  else if (email.length > EMAIL_MAX || !EMAIL_RE.test(email))
    errors.email = "올바른 이메일 형식이 아닙니다.";

  if (!phone) errors.phone = "전화번호를 입력해 주세요.";
  else if (!PHONE_RE.test(phone))
    errors.phone = "올바른 전화번호 형식이 아닙니다. (예: 010-1234-5678)";

  if (!message) errors.message = "문의 내용을 입력해 주세요.";
  else if (message.length > MESSAGE_MAX)
    errors.message = `문의 내용은 ${MESSAGE_MAX}자 이내로 입력해 주세요.`;

  return errors;
}

// 관리자 메모 (inquiry_notes.body)
export const NOTE_MAX = 1000;
