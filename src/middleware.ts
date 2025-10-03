import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

const ProtectedPages = ['/cart', '/profile'];
const authPages = ['/login', '/rejester'];

export default async function middleware(req: NextRequest) {
    let token = await getToken({ req });

    if (ProtectedPages.includes(req.nextUrl.pathname)) {
        if (token) {
            return NextResponse.next();
        } else {
            const redirectUrl = new URL('/login', req.nextUrl.origin);
            return NextResponse.redirect(redirectUrl);
        }
    }

    if (authPages.includes(req.nextUrl.pathname)) {
        if (token) {
            const redirectUrl = new URL('/', req.nextUrl.origin);
            return NextResponse.redirect(redirectUrl);
        } else {
            return NextResponse.next();
        }
    }

    return NextResponse.next();
}
export const config = {
    matcher: ['/cart', '/profile', '/login', '/rejester']
}