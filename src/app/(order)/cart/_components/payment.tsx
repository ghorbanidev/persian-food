"use client"

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { PaymentPropsType } from "./_types/payment.type";
import { Button } from "@/app/_components/ui/button";
import { payment } from "@/actions/cart";
import { useNotificationStore } from "@/stores/notification.store";


export default function Payment({ cart, coupon, address_id }: PaymentPropsType) {

    const [statePayment, formActionPayment] = useActionState(payment, null)

    const showNotification = useNotificationStore(
        (state) => state.showNotification
    );

    const router = useRouter()

    useEffect(() => {
        if (statePayment?.isSuccess) {
            showNotification({
                message: "در حال انتقال به درگاه پرداخت",
                type: "info",
            });

            router.push(statePayment.response!.url as string)

        } else if (!statePayment?.isSuccess && statePayment?.error) {
            
            showNotification({
                message: typeof statePayment.error?.errors === "string"
                    ? statePayment.error.errors
                    : Object.values(statePayment.error?.errors || {}).flat().join(", ") || "خطای نامشخصی رخ داده",
                type: "error",
            });
        }
        
    }, [statePayment, router, showNotification])


    return (
        <form action={formActionPayment}>
            <input type="hidden" name="cart" value={JSON.stringify(cart)} />
            {coupon?.code && <input type="hidden" name="coupon" value={coupon.code} />}
            {address_id && <input type="hidden" name="address_id" value={address_id} />}
            <Button isDisabled={!address_id} variant="success" type="submit" className="user_option btn-auth mt-4">پرداخت</Button>
        </form>
    )
}