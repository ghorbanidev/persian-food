/* eslint-disable @typescript-eslint/no-empty-object-type */

interface Problem {
    status: number;
    detail?: string;
    errors?: Record<string, string[]> | string | null;
}

interface BadRequestError extends Problem { }
interface UnAuthorizedError extends Problem { }
interface ValidationError extends Problem { }
interface NotFoundError extends Problem { }
interface UnHandledException extends Problem { }
interface NetworkError extends Problem { }

type ApiError =
    | BadRequestError
    | UnAuthorizedError
    | ValidationError
    | NotFoundError
    | UnHandledException
    | NetworkError;

export type {
    Problem,
    BadRequestError,
    UnAuthorizedError,
    ValidationError,
    NotFoundError,
    UnHandledException,
    NetworkError,
    ApiError
}