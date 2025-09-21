import NextAuth, { CredentialsSignin } from "next-auth";
import { authConfig } from "./auth.config";
import CredentialsProvider from "next-auth/providers/credentials";
import { JWT } from "next-auth/jwt";
import { VerifyUserModel } from "./app/(auth)/verify/types/verify.types";
import { createData } from "./core/http-service/http-service";
import { API_URL } from "./configs/global";
import { ApiResponse } from "./types/operation-result";
import { User as UserInfo, UserSession, UserToken } from "./types/user.interface";
import { AxiosResponse } from "axios";


declare module "next-auth" {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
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

//FIXME : should be Problem type for problem and err
export class AuthroizeError extends CredentialsSignin {
    // problem: Problem;
    problem
    // constructor(err: Problem) {
    constructor(err) {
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
                        throw new AuthroizeError("Invalid credentials or missing token");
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
                    //FIXME : should be Problem type casting
                    throw new AuthroizeError(error);
                    // throw new AuthroizeError(error as Problem);
                    // throw new AuthroizeError(mapApiErrorToProblem(error.response?.data ?? error));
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