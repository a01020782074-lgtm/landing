const dateTime = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23", // hour12:false 는 일부 브라우저에서 자정을 24시로 표시
});

export function formatDateTime(date: Date) {
  return dateTime.format(date);
}
