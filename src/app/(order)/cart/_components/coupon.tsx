"use client"

import { useActionState, useEffect } from "react";
import { SetCouponType } from "./_types/coupon-props.type";
import { checkCoupon } from "@/actions/cart";
import { Button } from "@/app/_components/ui/button";
import { Input } from "@/app/_components/ui/input";
import { useNotificationStore } from "@/stores/notification.store";


export default function Coupon({ setCoupon }: { setCoupon: SetCouponType }) {

    const [state, formAction] = useActionState(checkCoupon, null);
    
    const showNotification = useNotificationStore((state) => state.showNotification);

    useEffect(() => {

        if (state?.status === "success") {

            if (state?.data) {
                setCoupon({ code: state.data.code, percent: state.data.percentage });
            }

            showNotification({
                type: "success",
                message: "کد تخفیف شما با موفقیت اعمال شد"
            })
        } else if (state?.status === "error") {
            const msg =
                typeof state.message === "string"
                    ? state.message
                    : state.message?.error?.[0] ?? "خطای نامشخص";
            showNotification({
                type: "error",
                message: msg
            })
        }
    }, [state, setCoupon, showNotification])


    return (
        <form action={formAction}>
            <div className="flex justify-between gap-2">
                <Input name="code" variant="bordered" type="text" helperText="کد تخفیف" />
                <Button variant="primary" type="submit" className="text-1xl">اعمال کد تخفیف</Button>
            </div>
        </form>
    )
}