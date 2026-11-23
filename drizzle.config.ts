import { defineConfig } from "drizzle-kit";

// drizzle-kit는 .env를 자동으로 읽지 않으므로 직접 불러옴
try {
  process.loadEnvFile();
} catch {}

export default defineConfig({
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
