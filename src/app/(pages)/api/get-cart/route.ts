import { getUserToken } from "@/lib/Utilities/getToken";
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
    const token = await getUserToken()
    const response = await fetch(`${process.env.NEXT_API}/cart`, {

        method: "GET",
        headers: {
            token: token + ''


        }
    });
    const playload = await response.json();
    return NextResponse.json(playload)

}