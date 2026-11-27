import { DefaultSession } from "next-auth";

declare module "next-auth"{
    interface Session{
        user: User & DefaultSession["user"]
    }
}

interface User{
    id: string,
    name: string,
    email: string,
    emailVerified?: null | string | boolean;
    image?: string;
    stripe_customes_id?: string;
    times: string[];
    anddress?: string;
    phone?: string;
    status: boolean;
    createdAt: string;
    updateAt: string;
}