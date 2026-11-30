import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "관리자 · 온장부 세무회계",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <div className="flex flex-1 flex-col bg-slate-50 font-sans">{children}</div>;
}
