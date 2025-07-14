// import { Problem } from "@/types/http-errors.interface";
import { ApiResponse, OperationResult } from "@/types/operation-result";
import { handleError } from "@/utils/formatApiError";
import { AxiosError } from "axios";

import { AxiosResponse } from "axios";




export async function serverActionWrapper<T>(
    action: () => Promise<AxiosResponse<ApiResponse<T>>>
): Promise<OperationResult<T>> {

    try {
        const response = await action();
        const apiData = response.data;

        if (apiData.status === "success") {
            return { isSuccess: true, response: apiData.data };
        }
} catch (error: unknown) {
        const axiosError = error as AxiosError<ApiResponse<T>>;

        if (axiosError) {
            return {
                isSuccess: false,
                error: {
                    status: axiosError.status!,
                    errors: handleError(axiosError?.message || "خطا در ارسال پیام. لطفا دوباره تلاش کنید."),
                },
            };
        }
    }

    throw new Error("خطای ناشناخته‌...");
}