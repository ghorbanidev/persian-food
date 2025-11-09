"use server"

import { AxiosHeaders, AxiosResponse } from "axios";
import { auth } from "@/auth";
import { createData, readData } from "@/core/http-service/http-service";
import { ApiResponse, OperationResult } from "@/types/operation-result";
import { Address } from "@/types/addresses.interface";
import { serverActionWrapper } from "../server-action-wrapper";
import { PaymentState } from "@/app/(order)/cart/_components/_types/payment.type";



async function checkCoupon(prevState: ApiResponse<{ code: string, percentage: number }> | null, formData: FormData): Promise<ApiResponse<{ code: string; percentage: number }> | null> {

    try {
        const code = formData.get("code") as string;
        if (code === "") {
            return {
                status: "error",
                message: "وارد کردن کد کوپن الزامی است"
            }
        }

        const session = await auth();

        const headers = new AxiosHeaders({
            Authorization: `Bearer ${session?.user?.accessToken}`,
        });

        const response = await createData<{ code: string }, AxiosResponse<ApiResponse<{ percentage: number }>>>(`/check-coupon`, { code }, headers)

        const data = response.data

        if (data.status === "success") {
            return {
                status: data.status,
                message: "کد تخفیف شما با موفقیت اعمال شد",
                data: {
                    percentage: data.data?.percentage ?? 0,
                    code
                }
            }
        }
    } catch (error: unknown) {
        const apiError = error as Partial<ApiResponse<void>>;

        if (
            typeof apiError === "object" &&
            apiError !== null &&
            typeof apiError.status === "number" &&
            apiError.message &&
            typeof apiError.message === "object" &&
            Array.isArray(apiError.message.error)
        ) {
            return {
                status: "error",
                message: apiError.message.error[0],
            };
        }
    }
    return {
        status: "error",
        message: "خطای نامشخصی رخ داده",
    };
}



async function payment(prevState: OperationResult<{ "url": string }> | null, formData: FormData) {

    const cart = formData.get("cart")
    const coupon = formData.get("coupon") as string | null;
    const address_id = formData.get("address_id") as string | undefined;

    const session = await auth();

    const headers = new AxiosHeaders({
        Authorization: `Bearer ${session?.user?.accessToken}`,
    });

    return serverActionWrapper(
        async () => await createData<PaymentState, { data: ApiResponse<{ "url": string }> }>("payment/send", { cart: JSON.parse(cart as string), coupon, address_id }, headers)
    );

}



async function getAddresses() {

    const session = await auth();

    const headers = new AxiosHeaders({
        Authorization: `Bearer ${session?.user?.accessToken}`,
    });

    return serverActionWrapper(
        async () => await readData<{ data: ApiResponse<Address[]> }>("user/addresses", headers)
    );
}



async function paymentVerify(trackId: string, status: string) {

    return serverActionWrapper(
        async () => await createData<{ token: string, status: string }, { data: ApiResponse<{ status: false; error: string } | { status: true; transID: string | null }> }>("payment/verify", { token: trackId, status })
    );

}


export { checkCoupon, getAddresses, payment, paymentVerify }