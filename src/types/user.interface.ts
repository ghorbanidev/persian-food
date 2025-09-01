export interface User {
    user: {
        id: number;
        name?: string | null;
        email?: string | null;
        cellphone: string;
        created_at: string;
    },
    token: string;
}

export interface UserToken {
    // mobile: string;
    // picture?: number;
    // exp: number;
    id: string;
    name?: string | null;
    email?: string | null;
    cellphone: string;
    created_at: string;
    accessToken: string;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface UserSession extends UserToken { }