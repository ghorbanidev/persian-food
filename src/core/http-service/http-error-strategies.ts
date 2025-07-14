import { ApiError, BadRequestError, NetworkError, NotFoundError, UnAuthorizedError, UnHandledException, ValidationError } from "@/types/http-errors.interface";

export type ApiErrorHandler = (error: ApiError) => void;


export const badRequestErrorStrategy: ApiErrorHandler = errorData => { throw { ...errorData, status: 400, } as BadRequestError; }

export const validationErrorStrategy: ApiErrorHandler = errorData => { throw { ...errorData, status: 422, } as ValidationError; }

export const NotFoundErrorStrategy: ApiErrorHandler = errorData => { throw { ...errorData, status: 404, detail: "سرویس مورد نظر یافت نشد" } as NotFoundError; }

export const unhandledExceptionStrategy: ApiErrorHandler = errorData => { throw { ...errorData, status: 500, detail: "خطای سرور" } as UnHandledException; }

export const networkErrorStrategy = () => { throw { detail: "خطای شبکه. لطفا اتصال اینترنت خود را بررسی کنید" } as NetworkError; }

export const UnAuthorizedErrorStrategy: ApiErrorHandler = errorData => {
    throw {
        ...errorData,
        status: 403,
        detail: "دسترسی به سرویس مورد نظر امکان پذیر نمی باشد"
    } as UnAuthorizedError;
}


export const ErrorHandler: Record<number, ApiErrorHandler> = {
    400: (errorData) => (errorData.errors ? validationErrorStrategy : badRequestErrorStrategy)(errorData),
    403: UnAuthorizedErrorStrategy,
    404: NotFoundErrorStrategy,
    422: validationErrorStrategy,
    500: unhandledExceptionStrategy,
}