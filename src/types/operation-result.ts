import { Problem } from "./http-errors.interface";
import { Status } from "./status.type";

export type OperationResult<T> = {
    isSuccess: boolean;
    error?: Problem;
    response?: T | null;
}

export type ApiResponse<T> = {
    status: Status;
    data: T;
    message: Record<string, string | string[]> | string | null;
};

export type LogoutData = {
    data: string[];
};