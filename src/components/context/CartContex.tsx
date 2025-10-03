"use client"

import { CartResponse } from "@/interfaces/carts";
import { useSession } from "next-auth/react";

import { createContext, ReactNode, useEffect, useState } from "react";


export const CartContext = createContext<{
    cartData: CartResponse | null,
    setCartData: (value: CartResponse | null) => void,
    iaLoading: boolean,
    setIsLoding: (value: boolean) => void,
    getcart: () => void,

}>({
    cartData: null,
    setCartData: () => { },
    iaLoading: false,
    setIsLoding: () => { },
    getcart: () => { },
});
export default function CarContextProvider({ children }: { children: ReactNode }) {
    const [cartData, setCartData] = useState<CartResponse | null>(null);
    const [iaLoading, setIsLoding] = useState<boolean>(true);
    const session = useSession();

    async function getcart() {
        setIsLoding(true)
        if (session.status == 'authenticated') {
            const response = await fetch('http://localhost:3000/api/get-cart'
            );
            const payload: CartResponse = await response.json();
            setCartData(payload);
            console.log(payload);


        }
        setIsLoding(false);

    }
    useEffect(() => {
        getcart();
    }, [session]

    )
    return <CartContext.Provider value={{ cartData, setCartData, iaLoading, setIsLoding, getcart }}>
        {children}
    </CartContext.Provider>
}