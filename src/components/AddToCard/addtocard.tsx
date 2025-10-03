"use client"
import React, { useContext, useState } from 'react'
import { CardFooter } from '../ui/card'
import { Button } from '../ui/button'
import { HeartIcon, Loader2, ShoppingCartIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { CartContext } from '../context/CartContex'
import { CartResponse } from '@/interfaces'
import { addcarts } from '@/app/(pages)/categories/action/addcarts.action'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'


export default function AddToCard({ productId }: { productId: string }) {
    const [isLoading, setIsLoading] = useState(false);
    const { getcart, setCartData } = useContext(CartContext);
    let session = useSession();
    let router = useRouter()
    async function addProductToCart() {
        if (session.status == 'authenticated') {
            setIsLoading(true)
            const payload = await addcarts(productId)
            toast.success(payload.message!);

            setCartData(payload);
            setIsLoading(false)

        } else {
            router.push('/login')
        }

    }
    return <>
        <CardFooter className='gap-1'>
            <Button disabled={isLoading} onClick={addProductToCart} className='grow cursor-pointer'>{isLoading ? <Loader2 className='animate-spin' /> : <ShoppingCartIcon />} Add To Card</Button>
            <HeartIcon />
        </CardFooter>

    </>
}
