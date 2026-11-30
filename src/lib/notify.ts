import type { Inquiry } from "@/db";

// 새 문의가 접수되면 관리자에게 메일을 보냅니다. (Resend HTTP API 사용)
// 필요한 환경변수 (.env):
//   RESEND_API_KEY       Resend에서 발급한 API 키
//   INQUIRY_NOTIFY_TO    알림 받을 메일 주소 (쉼표로 여러 개 가능)
//   INQUIRY_NOTIFY_FROM  보내는 주소 (선택, 기본값 onboarding@resend.dev — 도메인 인증 전에는
//                        Resend 가입 메일 주소로만 보낼 수 있습니다)
//   SITE_URL             (선택) 메일에 관리자 페이지 링크를 넣을 때 사용. 예: https://example.com
// 키가 없으면 메일을 보내지 않고 건너뜁니다. 메일 실패가 문의 접수 자체를 막지는 않습니다.

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function notifyNewInquiry(inquiry: Inquiry): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_NOTIFY_TO?.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!apiKey || !to?.length) {
    console.warn("[notifyNewInquiry] RESEND_API_KEY 또는 INQUIRY_NOTIFY_TO가 없어 메일을 건너뜁니다.");
    return;
  }

  const from = process.env.INQUIRY_NOTIFY_FROM || "문의 알림 <onboarding@resend.dev>";
  const siteUrl = process.env.SITE_URL?.replace(/\/+$/, "");
  const adminUrl = siteUrl ? `${siteUrl}/admin/inquiries/${inquiry.id}` : null;
  const receivedAt = inquiry.createdAt.toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });

  const text = [
    `새 문의가 접수되었습니다. (#${inquiry.id})`,
    "",
    `이름: ${inquiry.name}`,
    `이메일: ${inquiry.email}`,
    `전화번호: ${inquiry.phone}`,
    `접수 시각: ${receivedAt}`,
    "",
    "문의 내용:",
    inquiry.message,
    ...(adminUrl ? ["", `관리자 페이지: ${adminUrl}`] : []),
  ].join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:4px 12px 4px 0;color:#666;white-space:nowrap">${label}</td><td style="padding:4px 0">${escapeHtml(value)}</td></tr>`;
  const html = `
<div style="font-family:sans-serif;font-size:14px;line-height:1.6;color:#111">
  <h2 style="margin:0 0 12px;font-size:18px">새 문의가 접수되었습니다 (#${inquiry.id})</h2>
  <table style="border-collapse:collapse">
    ${row("이름", inquiry.name)}
    ${row("이메일", inquiry.email)}
    ${row("전화번호", inquiry.phone)}
    ${row("접수 시각", receivedAt)}
  </table>
  <p style="margin:16px 0 4px;color:#666">문의 내용</p>
  <div style="white-space:pre-wrap;padding:12px;background:#f5f5f5;border-radius:6px">${escapeHtml(inquiry.message)}</div>
  ${adminUrl ? `<p style="margin-top:16px"><a href="${escapeHtml(adminUrl)}">관리자 페이지에서 보기</a></p>` : ""}
</div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: inquiry.email,
      subject: `[문의 접수] ${inquiry.name}님의 새 문의`,
      text,
      html,
    }),
  });

  if (!res.ok) {
    throw new Error(`Resend ${res.status}: ${await res.text()}`);
  }
}
