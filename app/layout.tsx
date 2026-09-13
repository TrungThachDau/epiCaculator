import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EpiCaculator - Y Học Dự Phòng & Dịch Tễ Học",
  description: "Web app tính toán Dịch tễ học và Y học dự phòng phong cách Duolingo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
