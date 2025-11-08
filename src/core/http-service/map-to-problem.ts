import { Problem } from "@/types/http-errors.interface";
import { ApiResponse } from "@/types/operation-result";

type ApiErrorResponse = Omit<ApiResponse<void>, "status"> & {status: number};


export default function mapApiErrorToProblem(resp: ApiErrorResponse ): Problem {

    const status = typeof resp?.status === "number" ? resp.status : 0;

    const rawMsg = resp?.message ?? null;

    let errors: Record<string, string[]> | string | null = null;

    if (rawMsg == null) {
        errors = null;
    } else if (typeof rawMsg === "string") {
        errors = rawMsg;
    } else if (typeof rawMsg === "object") {
        errors = {};
        for (const [k, v] of Object.entries(rawMsg)) {
            if (Array.isArray(v)) {
                (errors as Record<string, string[]>)[k] = v.map((x) => String(x));
            } else if (v == null) {
                (errors as Record<string, string[]>)[k] = [];
            } else {
                (errors as Record<string, string[]>)[k] = [String(v)];
            }
        }
    } else {
        errors = String(rawMsg);
    }

    let detail: string | undefined = undefined;
    if (typeof errors === "string") {
        detail = errors;
    } else if (errors && typeof errors === "object") {
        const firstKey = Object.keys(errors)[0];
        if (firstKey) {
            const arr = (errors as Record<string, string[]>)[firstKey];
            if (Array.isArray(arr) && arr.length > 0) detail = arr[0];
        }
    }

    const problem: Problem = {
        status,
        errors,
    };
    if (detail) problem.detail = detail;

    return problem;
}
