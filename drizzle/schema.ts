import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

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
