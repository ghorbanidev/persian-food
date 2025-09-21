import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { Header } from "./_components/layout/header";
import { Footer } from "./_components/layout/footer";
import NextTopLoader from "nextjs-toploader";
import AuthProvider from "@/providers/auth-provider";
import { Notifications } from "./_components/ui/notification/notifications";
import QueryProvider from "@/providers/react-query-provider";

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
    <html lang="fa" dir="rtl" className="selection:bg-primary selection:text-white">
      <body
        className={`${Vazir.className} antialiased bg-white dark:bg-black`}
      >
        <NextTopLoader
          showSpinner={false}
          color="var(--color-primary)"
        />
        <Notifications />
        <AuthProvider>
          <QueryProvider>
            <Header />
            <main>
              {children}
            </main>
            <Footer />
          </QueryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
