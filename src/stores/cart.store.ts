import { ProductType } from "@/types/product.interface"
import { create } from "zustand"
import { persist } from "zustand/middleware"

type CartState = {
    cart: ProductType[]
    addToCart: (item: ProductType) => void
    removeFromCart: (id: number) => void
    increment: (id: number) => void
    decrement: (id: number) => void
    clearCart: () => void
    totalAmount: () => number
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            cart: [],

            addToCart: (item) =>
                set((state) => {
                    const exist = state.cart.find((i) => i.id === item.id);
                    if (exist) {
                        return {
                            cart: state.cart.map((i) =>
                                i.id === item.id ? { ...i, qty: i.qty + 1 } : i
                            ),
                        };
                    }
                    return { cart: [...state.cart, { ...item, qty: 1 }] };
                }),

            removeFromCart: (id) =>
                set((state) => ({
                    cart: state.cart.filter((p) => p.id !== id),
                })),

            increment: (id) =>
                set((state) => ({
                    cart: state.cart.map((p) =>
                        p.id === id && p.qty < p.quantity
                            ? { ...p, qty: p.qty + 1 }
                            : p
                    ),
                })),

            decrement: (id) =>
                set((state) => ({
                    cart: state.cart.map((p) =>
                        p.id === id && p.qty > 1
                            ? { ...p, qty: p.qty - 1 }
                            : p
                    ),
                })),

            clearCart: () => set({ cart: [] }),

            totalAmount: () =>
                get().cart.reduce(
                    (sum, item) =>
                        sum +
                        (item.is_sale ? item.sale_price : item.price) * item.qty,
                    0
                ),
        }),
        {
            name: "cart-storage",
        }
    )
);
