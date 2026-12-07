import { index, integer, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

// 홈페이지 문의 폼 (src/components/ContactForm.tsx) 에서 받는 값
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  message: text("message").notNull(), // 폼에서 1000자 제한
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Inquiry = typeof inquiries.$inferSelect;
export type NewInquiry = typeof inquiries.$inferInsert;

// 관리자가 문의마다 남기는 메모 (한 문의에 여러 개)
// 문의를 지우면 달린 메모도 함께 지워짐
export const inquiryNotes = pgTable(
  "inquiry_notes",
  {
    id: serial("id").primaryKey(),
    inquiryId: integer("inquiry_id")
      .notNull()
      .references(() => inquiries.id, { onDelete: "cascade" }),
    body: text("body").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (t) => [index("inquiry_notes_inquiry_id_idx").on(t.inquiryId)],
);

export type InquiryNote = typeof inquiryNotes.$inferSelect;
export type NewInquiryNote = typeof inquiryNotes.$inferInsert;
