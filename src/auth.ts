import NextAuth, { CredentialsSignin } from "next-auth";
import { authConfig } from "./auth.config";
import CredentialsProvider from "next-auth/providers/credentials";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import type { JWT } from "next-auth/jwt";
import { VerifyUserModel } from "./app/(auth)/verify/types/verify.types";
import { createData } from "./core/http-service/http-service";
import { API_URL } from "./configs/global";
import { ApiResponse } from "./types/operation-result";
import { User as UserInfo, UserSession, UserToken } from "./types/user.interface";
import { AxiosResponse } from "axios";
import { Problem } from "./types/http-errors.interface";
import mapApiErrorToProblem from "./core/http-service/map-to-problem";


declare module "next-auth" {
    interface User {
        accessToken: string;
    }

    interface Session {
        user: UserSession;
    }
}

declare module "next-auth/jwt" {
    interface JWT {
        user: UserToken;
    }
}

export class AuthroizeError extends CredentialsSignin {
    problem: Problem;
    constructor(err: Problem) {
        super();
        this.problem = err;
    }
}

export const {
    signIn,
    signOut,
    auth,
    handlers: { GET, POST }
} = NextAuth({
    ...authConfig,
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                login_token: { label: "login_token", type: "text" },
                otp: { label: "code", type: "text" }
            },
            async authorize(credentials) {
                try {
                    const userFromApi = await createData<VerifyUserModel, AxiosResponse<ApiResponse<UserInfo>>>(
                        `${API_URL}/auth/check-otp`,
                        {
                            login_token: credentials.login_token as string,
                            otp: credentials.otp as string,
                        }
                    );

                    const userInfo = userFromApi.data.data

                    if (!userInfo?.user || !userInfo.token) {
                        throw new AuthroizeError({
                            status: 422,
                            errors: "Invalid Credentials Or Missing Token",
                        } as Problem);
                    }

                    // Auth.js expects the user object to be returned
                    return {
                        id: String(userInfo?.user.id),
                        name: userInfo?.user.name,
                        email: userInfo?.user.email,
                        cellphone: userInfo?.user.cellphone,
                        created_at: userInfo?.user.created_at,
                        accessToken: userInfo?.token,
                    };
                } catch (error: unknown) {
                    const err = error as Omit<ApiResponse<void>, "status"> & { status: number; };
                    throw new AuthroizeError(mapApiErrorToProblem(err));
                }
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.user = user as UserToken;
                token.user.accessToken = user.accessToken;
            }
            return token;
        },
        async session({ session, token }) {
            Object.assign(session.user, token.user ?? {});
            return session;
        },
    }
})