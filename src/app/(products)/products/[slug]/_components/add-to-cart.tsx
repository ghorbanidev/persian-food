"use client"

import { useState } from "react"
import { useCartStore } from "@/stores/cart.store"
import { ProductType } from "@/types/product.interface"

export const AddToCart = ({ product }: { product: ProductType }) => {

    const { cart, addToCart, removeFromCart, increment, decrement } = useCartStore()
    const [animate, setAnimate] = useState<boolean>(false)

    const cartItem = cart.find((i) => i.id === product.id)
    const count = cartItem?.qty || 0

    const triggerAnimation = () => {
        setAnimate(true)
        setTimeout(() => setAnimate(false), 200)
        //FIXME: ClearTimeOut ???
    }

    const handleAddToCart = () => {
        if (!cartItem) addToCart(product)
        triggerAnimation()
    }

    const handleIncrement = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation()
        if (cartItem && cartItem.qty < product.quantity) {
            increment(product.id)
            triggerAnimation()
        }
    }

    const handleDecrement = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation()
        if (cartItem && cartItem.qty > 1) {
            decrement(product.id)
            triggerAnimation()
        } else if (cartItem && cartItem.qty === 1) {
            removeFromCart(product.id)
        }
    }

    return (
        <button
            onClick={handleAddToCart}
            className="relative w-full max-w-[180px] rounded-2xl bg-primary text-white cursor-pointer font-medium py-3 transition-all duration-300 overflow-hidden"
        >
            {count === 0 ? (
                "افزودن به سبد خرید"
            ) : (
                <div className="flex items-center justify-center gap-4">
                    <span
                        onClick={handleDecrement}
                        className="w-7 h-7 flex items-center justify-center text-secondary rounded-full text-3xl font-bold transition"
                    >
                        −
                    </span>

                    <span
                        className={` text-lg font-semibold inline-block transition-all duration-200 ${animate ? "scale-125 opacity-100" : "scale-100 opacity-90"
                            }`}
                    >
                        {count}
                    </span>

                    <span
                        onClick={handleIncrement}
                        className="w-7 h-7 flex items-center justify-center text-secondary rounded-full text-3xl font-bold transition"
                    >
                        +
                    </span>
                </div>
            )}
        </button>
    )
}
