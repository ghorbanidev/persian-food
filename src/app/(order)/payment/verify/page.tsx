"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { paymentVerify } from "@/actions/cart"
import { Button } from "@/app/_components/ui/button"
import { useCartStore } from "@/stores/cart.store"
import { IconCheck, IconClose } from "@/app/_components/ui/icons/icons"
import { Loading } from "@/app/_components/ui/loading"
import { PaymentResponse } from "./_types/payment-response.type"


export default function PaymentVerifyPage() {

    const searchParams = useSearchParams()
    const trackId = searchParams.get("trackId")
    const status = searchParams.get("status")


    const [payment, setPayment] = useState<PaymentResponse | null>(null)
    const [loading, setLoading] = useState<boolean>(true)

    const { clearCart } = useCartStore()


    if (!trackId || !status) {
        // FIXME : should be a show notification
        throw new Error("Missing required search params");
    }

    useEffect(() => {
        const verify = async () => {
            const data = await paymentVerify(trackId, status)
            setPayment(data.response ?? null)
            setLoading(false)
        }
        verify()
    }, [trackId, status])


    useEffect(() => {
        if (payment?.status) {
            clearCart()
        }
    }, [payment?.status, clearCart])

    return (
        <section className="flex items-center justify-center min-h-screen bg-secondary px-4">
            <div className="w-full max-w-md">
                {loading ? (
                    <div className="flex justify-center">
                        <Loading type="spinner" variant="primary" />
                    </div>
                ) : (
                    <div className="bg-white shadow-lg rounded-2xl p-6 text-center">
                        <div className="mb-6">
                            <div className="flex items-center justify-center">
                                {payment?.status ? (
                                    <IconCheck className="w-16 h-16 mx-auto text-success" />
                                ) : (
                                    <IconClose className="w-10 h-10 mx-auto text-error" />
                                )}
                            </div>

                            {payment?.status ? (
                                <h5 className="mt-4 text-lg font-semibold text-success">
                                    پرداخت شما با موفقیت انجام شد
                                </h5>
                            ) : (
                                <h5 className="mt-4 text-lg font-semibold text-error">
                                    {payment?.error}
                                </h5>
                            )}
                        </div>

                        <div className="flex items-center justify-between gap-4">
                            {payment?.status ? (
                                <Link href="/profile" className="w-full">
                                    <Button
                                        variant="primary"
                                        className="w-full rounded-xl"
                                    >
                                        مشاهده سفارش
                                    </Button>
                                </Link>
                            ) : (
                                <Link href="/cart" className="w-full">
                                    <Button
                                        variant="primary"
                                        className="w-full rounded-xl"
                                    >
                                        سبد خرید
                                    </Button>
                                </Link>
                            )}
                            <Link href="/" className="w-full">
                                <Button
                                    variant="secondary"
                                    className="w-full rounded-xl"
                                >
                                    بازگشت به سایت
                                </Button>
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}
