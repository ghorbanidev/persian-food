import {ApiResponse,OperationResult} from "@/types/operation-result";
import { handleError } from "@/utils/formatApiError";
import { Problem } from '@/types/http-errors.interface';


export async function serverActionWrapper<T>(
    action: () => Promise<{ data: ApiResponse<T> }>
    // action: () => Promise<T>
    // action: () => Promise<AxiosResponse<ApiResponse<T>>>
): Promise<OperationResult<T>> {

    try {
        const response = await action();
        const apiData = response.data;

        if (apiData.status === "success") {
            return { isSuccess: true, response: apiData.data };
        }
    } catch (error: unknown) {
        const err = error as Problem;
        const errorMessage =
            'message' in err && typeof err.message === 'string'
                ? err.message
                : "خطا در ارسال پیام. لطفا دوباره تلاش کنید.";

        if (err) {
            return {
                isSuccess: false,
                error: {
                    status: err.status!,
                    errors: handleError(errorMessage || "خطا در انجام عملیات! لطفا دوباره تلاش کنید."),
                    // errors: handleError(err.message || "خطا در انجام عملیات! لطفا دوباره تلاش کنید."),
                },
            };
        }
    }

    throw new Error("خطای ناشناخته‌...");
}