import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const Vazir = Vazirmatn({
  variable: "--font-vazir",
  subsets: ["arabic"],
});


export const metadata: Metadata = {
  title: "پرشین فود | صفحه اصلی",
  description: "خرید آنلاین فست فود | پیتزا , ساندویچ , برگر و... با بهترین کیفیت و ارسال فوری"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${Vazir.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
