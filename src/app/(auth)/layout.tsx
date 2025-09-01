import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "پرشین فود | صفحه ورود",
    description: "خرید آنلاین فست فود | پیتزا , ساندویچ , برگر و... با بهترین کیفیت و ارسال فوری"
};

export default function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-secondary overflow-hidden px-4">
            <div className="absolute w-screen-3/4 h-half-screen md:bg-gradient-first opacity-30 rounded-full blur-3xl animate-blob -top-40 -left-40 z-0"></div>
            <div className="absolute w-screen-3/4 h-half-screen text-center md:bg-gradient-second opacity-20 rounded-full blur-3xl animate-blob animation-delay-2000 -bottom-32 -right-32 z-0"></div>

            <div className="relative z-10 backdrop-blur-2xl bg-white rounded-3xl shadow-2xl max-w-md w-full p-10 space-y-6 text-secondary">
                <h2 className="text-3xl font-bold">🍔 ورود / ثبت‌نام</h2>
                {children}
            </div>
        </div>
    );
}
