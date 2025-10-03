import { decode } from "next-auth/jwt"
import { cookies } from "next/headers"

export async function getUserToken() {

    const token = (await cookies()).get('next-auth.session-token')?.value
    const accesstoken = await decode({ token: token, secret: process.env.AUTH_SECRET! })
    return accesstoken?.token
}