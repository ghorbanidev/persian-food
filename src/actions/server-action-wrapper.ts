import {
    //  ApiResponse,
    OperationResult
} from "@/types/operation-result";
import { handleError } from "@/utils/formatApiError";
// import { AxiosError } from "axios";
import { Problem } from '@/types/http-errors.interface';


export async function serverActionWrapper<T>(
    action: () => Promise<T>
): Promise<OperationResult<T>> {

    try {
        const response = await action();
        const apiData = response.data;

        if (apiData.status === "success") {
            return { isSuccess: true, response: apiData.data };
        }
    } catch (error: unknown) {
        const err = error as Problem;

        if (err) {
            return {
                isSuccess: false,
                error: {
                    status: err.status!,
                    errors: handleError(err?.message || "خطا در ارسال پیام. لطفا دوباره تلاش کنید."),
                },
            };
        }
    }

    throw new Error("خطای ناشناخته‌...");
}