"use server"

import { CartResponse } from "@/interfaces";
import { getUserToken } from "@/lib/Utilities/getToken";


export async function addcarts(productId: string) {
    const token = await getUserToken()
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart', {

        method: "POST",
        body: JSON.stringify({ productId }),
        headers: {
            "Content-Type": "application/json",
            token: token + ''


        }
    });
    const payload: CartResponse = await response.json();
    return payload;
}