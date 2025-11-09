"use client"

import { useCartStore } from "@/stores/cart.store";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../../_components/ui/button";
import { salePercent } from "@/utils/salePercent";
import { numberFormat } from "@/utils/numberFormat";
import { useState } from "react";
import Address from "./_components/address";
import Coupon from "./_components/coupon";
import Payment from "./_components/payment";


export default function CartPage() {

    const [coupon, setCoupon] = useState<{ code: string, percent: number }>({ code: "", percent: 0 })
    const [addressId, setAddressId] = useState<string | undefined>(undefined);

    const { cart, increment, decrement, removeFromCart, clearCart, totalAmount } = useCartStore()


    return (
        <>
            <div className="relative min-h-screen flex items-center justify-center bg-secondary overflow-hidden">
                <div className="my-32 relative z-10 backdrop-blur-2xl bg-white min-h-screen w-full p-10 space-y-6 text-secondary">

                    {cart.length !== 0 ? (
                        <section className="py-10 select-none">
                            <div className="max-w-6xl mx-auto px-4">
                                <div className="overflow-x-auto rounded-lg shadow-sm">
                                    <table className="min-w-full text-sm text-right">
                                        <thead className="border-b-2 border-b-primary text-sm">
                                            <tr>
                                                <th className="p-3">محصول</th>
                                                <th className="p-3">نام</th>
                                                <th className="p-3">قیمت</th>
                                                <th className="p-3">تعداد</th>
                                                <th className="p-3">قیمت کل</th>
                                                <th className="p-3">حذف</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-neutral">
                                            {cart.map((item) => (
                                                <tr key={item.id} className="hover:bg-neutral">
                                                    <td className="p-3">
                                                        <div className="w-24 h-16 relative">
                                                            <Image
                                                                src={item.primary_image}
                                                                alt="product-image"
                                                                fill
                                                                // placeholder="blur"
                                                                // blurDataURL={getBlurDataURL()}
                                                                className="rounded-md object-cover"
                                                            />
                                                        </div>
                                                    </td>

                                                    <td className="p-3 font-semibold">{item.name}</td>
                                                    <td className="p-3">
                                                        <div className="space-x-1 space-x-reverse">
                                                            {item.is_sale ? (
                                                                <>
                                                                    <span className="text-success font-medium">
                                                                        {numberFormat(item.sale_price)}
                                                                    </span>
                                                                    <del className="text-neutral-dark text-xs">
                                                                        {numberFormat(item.price)}
                                                                    </del>
                                                                </>
                                                            ) : (
                                                                <span>{numberFormat(item.price)}</span>
                                                            )}
                                                            {" "}
                                                            <span>تومان</span>
                                                        </div>
                                                        {item.is_sale && (
                                                            <div className="text-xs text-error mt-1">
                                                                {salePercent(item.price, item.sale_price)}% تخفیف
                                                            </div>
                                                        )}
                                                    </td>
                                                    <td className="p-3">
                                                        <div className="flex items-center gap-2">
                                                            <span
                                                                onClick={() =>
                                                                    item.qty < item.quantity &&
                                                                    increment(item.id)
                                                                }
                                                                className="w-7 h-7 flex items-center justify-center text-3xl text-primary transition hover:scale-120 hover:cursor-pointer"
                                                            >
                                                                +
                                                            </span>
                                                            <div className="px-3 py-1 rounded-md">
                                                                {item.qty}
                                                            </div>
                                                            <span
                                                                onClick={() =>
                                                                    item.qty > 1 && decrement(item.id)
                                                                }
                                                                className="w-7 h-7 flex items-center justify-center text-3xl text-primary transition hover:scale-120 hover:cursor-pointer"
                                                            >
                                                                -
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="p-3 font-medium">
                                                        {item.is_sale ? (
                                                            <span>{numberFormat(item.sale_price * item.qty)}</span>
                                                        ) : (
                                                            <span>{numberFormat(item.price * item.qty)}</span>
                                                        )}
                                                        <span className="mr-1">تومان</span>
                                                    </td>
                                                    <td className="p-3">
                                                        <span
                                                            onClick={() => removeFromCart(item.id)}
                                                            className="text-error hover:text-error-hover text-4xl transition hover:scale-120 hover:cursor-pointer"
                                                        >
                                                            ×
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                <Button
                                    onClick={() => clearCart()}
                                    variant="error"
                                    className="mt-6"
                                >
                                    پاک کردن سبد خرید
                                </Button>

                                <div className="mt-6 flex flex-col md:flex-row gap-5 md:gap-0 items-center justify-between">
                                    <Coupon setCoupon={setCoupon} />
                                    <Address setAddressId={setAddressId} />
                                </div>

                                <div className="mt-8 max-w-md mx-auto">
                                    <div className="bg-white rounded-xl shadow-md p-6">
                                        <h5 className="font-bold text-lg mb-4">مجموع سبد خرید</h5>
                                        <ul className="space-y-2 text-sm">
                                            <li className="flex justify-between border-b-1 border-b-neutral border-dashed pb-2">
                                                <span>مجموع قیمت :</span>
                                                <span>{numberFormat(totalAmount())} تومان</span>
                                            </li>
                                            <li className="flex justify-between border-b-1 border-b-neutral border-dashed pb-2">
                                                <span>
                                                    تخفیف :
                                                    <span className="text-error mr-1">{coupon.percent}%</span>
                                                </span>
                                                <span className="text-error">
                                                    {(totalAmount() * coupon.percent) / 100} تومان
                                                </span>
                                            </li>
                                            <li className="flex justify-between font-semibold">
                                                <span>قیمت پرداختی :</span>
                                                <span>
                                                    {
                                                        numberFormat(totalAmount() - (totalAmount() * coupon.percent) / 100)
                                                    } تومان
                                                </span>
                                            </li>
                                        </ul>
                                        <Payment
                                            cart={cart}
                                            coupon={coupon}
                                            address_id={addressId}
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>
                    ) : (
                        <div className="py-20 text-center">
                            <div className="mb-4">
                                <i className="bi bi-basket-fill text-7xl"></i>
                            </div>
                            <h4 className="font-bold text-lg">سبد خرید شما خالی است</h4>
                            <Link
                                href="/menu"
                                className="inline-block mt-4 border border-neutral-dark px-4 py-2 rounded-lg hover:bg-neutral"
                            >
                                مشاهده محصولات
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}