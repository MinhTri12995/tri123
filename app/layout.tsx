import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LexiMate - Luyện viết & thi thử",
  description: "Nền tảng luyện viết và thi thử tiếng Anh với phản hồi AI thông minh."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
