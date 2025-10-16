"use server";

import { ApiResponse, LogoutData, OperationResult } from "@/types/operation-result";
import { serverActionWrapper } from "../server-action-wrapper";
import { createData } from "@/core/http-service/http-service";
import { ResendAuthCode, SignIn } from "@/app/(auth)/signin/types/signin.types";
import { VerifyUserModel } from "@/app/(auth)/verify/types/verify.types";
import { auth, AuthroizeError, signIn, signOut } from "@/auth";
import { AxiosHeaders, AxiosResponse } from "axios";
import { Problem } from "@/types/http-errors.interface";


export async function signInAction(
    prevState: OperationResult<Record<"login_token", string>> | null,
    formData: FormData
) {
    const cellphone = formData.get("cellphone") as string;

    return serverActionWrapper(
        async () =>
            await createData<SignIn, { data: ApiResponse<Record<"login_token", string>> }>("/auth/login", { cellphone })
    );
}

export async function resendCode(
    prevState: OperationResult<Record<"login_token", string>> | undefined,
    login_token: string
) {
    return serverActionWrapper(
        async () =>
            await createData<ResendAuthCode, { data: ApiResponse<Record<"login_token", string>> }>("/auth/resend-otp", { login_token })
    );
}


export async function verify(
    prevState: OperationResult<void> | undefined,
    model: VerifyUserModel
) {
    try {
        await signIn("credentials", {
            login_token: model.login_token,
            otp: model.otp,
            redirect: false
        })

        return {
            isSuccess: true,
        } satisfies OperationResult<void>

    } catch (error) {
        // FIXME : this return should be satisfies to OperationResult<void>
        if (error instanceof AuthroizeError) {
            return {
                isSuccess: false,
                error: error.problem
                // } satisfies OperationResult<void>
            }
        }
        throw new Error
    }
}



//FIXME : this function should be refactor
export async function logout() {

    try {
        const session = await auth();

        if (!session?.user?.accessToken) {
            return {
                isSuccess: false,
                error: {
                    status: 401,
                    detail: "Session or access token is missing",
                } satisfies Problem,
            };
        }

        const headers = new AxiosHeaders({
            Authorization: `Bearer ${session.user.accessToken}`,
        });

        const response = await createData<void, AxiosResponse<ApiResponse<LogoutData>>>("/auth/logout", undefined, headers);

        if (response.data.status !== "success") {
            return {
                isSuccess: false,
                error: {
                    status: 400,
                    detail: typeof response.data.message === "string"
                        ? response.data.message
                        : "Logout failed",
                } satisfies Problem,
            };
        }

        await signOut({ redirect: false });

        return {
            isSuccess: true
        } satisfies OperationResult<void>
    } catch (error) {
        return {
            isSuccess: false,
            error: {
                status: 500,
                detail: error instanceof Error ? error.message : "Logout failed",
            } satisfies Problem,
        };
    }
}