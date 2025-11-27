export interface Auth {
    user: User;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
}

export interface Feature {
    id: number;
    title: string;
    description: string;
    code_example: string;
}

export interface Release {
    id: number;
    tag_name: string;
    name: string;
    body: string;
    published_at: string;
    features?: Feature[];
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User;
    };
    [key: string]: unknown; // This allows for additional properties...
};
