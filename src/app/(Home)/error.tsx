"use client";

import { Button } from "../_components/ui/button";

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {

    const errorMessage = error?.message || "خطای غیرمنتظره‌ای رخ داده است.";

    function resetFn() {
        reset()
        window.location.reload()
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-secondary text-white p-6 text-center">
            <div className="max-w-md">
                <div className="flex justify-center mb-6">
                    <div className="relative w-40 h-40 bg-primary rounded-full flex items-center justify-center shadow-lg animate-bounce">
                        <span className="text-6xl" aria-hidden>
                            🍔
                        </span>
                    </div>
                </div>

                <h1 className="text-4xl font-extrabold text-error mb-3">
                    اوه نه! مشکلی پیش اومده 😅
                </h1>

                <p className="text-lg text-white mb-4 leading-relaxed">
                    سفارش‌تون پخته نشد! به نظر میاد سرورمون داغ کرده 🍟
                </p>

                <p className="text-sm text-white bg-error px-4 py-2 rounded-xl shadow-inner mb-6 break-words">
                    {errorMessage}
                </p>

                <div className="flex justify-center gap-3">
                    <Button
                        variant="info"
                        onClick={resetFn}
                    >
                        تلاش دوباره
                    </Button>
                </div>
            </div>
        </div>
    );
}
