"use client"
import React, { useContext, useState, useEffect } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Minus, Plus, Loader2, Phone } from "lucide-react"
import { CartContext } from "@/components/context/CartContex"
import { CartResponse } from "@/interfaces"
import toast from "react-hot-toast"

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import ChackOut from "@/components/ChackOut/ChackOut"
export function formatCurrency(num?: number) {
    if (!num) return "0 EGP"
    return num.toLocaleString("en-US", {
        style: "currency",
        currency: "EGP",
    })
}

export default function Cart() {
    let { cartData, iaLoading, getcart, setCartData } = useContext(CartContext)
    const [removingId, setRemovingId] = useState<string | null>(null)

    useEffect(() => {
        if (cartData) {
            if (typeof cartData?.data.products[0]?.product === "string") {
                getcart()
            }
        }
    }, [cartData, getcart])

    async function updateQuantity(productId: string, count: number) {
        try {
            let response = await fetch(
                `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        token:
                            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ODY1YmQ2NDA5YTQ0MzA0MTkxNzU5NiIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzU4NDg1MDc3LCJleHAiOjE3NjYyNjEwNzd9.F7GFLfohcmS59w7EVpzPNpGA1jUS3j3jCzNR5jFDz-o",
                    },
                    body: JSON.stringify({ count }),
                }
            )

            let data = await response.json()

            if (data.status === "success") {
                setCartData(data)
            }
        } catch (err) {
            console.log(err)
        }
    }

    async function removecartItem(productId: string) {
        setRemovingId(productId)
        const response = await fetch(
            `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
            {
                method: "DELETE",
                headers: {
                    token:
                        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ODY1YmQ2NDA5YTQ0MzA0MTkxNzU5NiIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzU4NDg1MDc3LCJleHAiOjE3NjYyNjEwNzd9.F7GFLfohcmS59w7EVpzPNpGA1jUS3j3jCzNR5jFDz-o",
                },
            }
        )
        const data: CartResponse = await response.json()
        if (data.status === "success") {
            toast.success("Product removed successfully")
            setCartData(data)
        }
        setRemovingId(null)
    }


    async function clearCart() {
        try {
            let response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
                method: "DELETE",
                headers: {
                    token:
                        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ODY1YmQ2NDA5YTQ0MzA0MTkxNzU5NiIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzU4NDg1MDc3LCJleHAiOjE3NjYyNjEwNzd9.F7GFLfohcmS59w7EVpzPNpGA1jUS3j3jCzNR5jFDz-o",
                },
            })

            let data = await response.json()

            if (data.message === "success") {
                setCartData(null)
                toast.success("Cart cleared successfully")
            }
        } catch (err) {
            console.log(err)
        }
    }


    const hasProducts = cartData?.numOfCartItems && cartData.numOfCartItems > 0

    return (
        <>
            {cartData ? (
                iaLoading || typeof cartData?.data?.products[0]?.product === "string" ? (
                    <div className="flex justify-center items-center h-40">
                        <Loader2 className="size-10 animate-spin text-green-600" />
                    </div>
                ) : (
                    <div className="container mx-auto px-4 py-6">
                        <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>
                        <p className="text-muted-foreground mt-1">
                            {cartData?.numOfCartItems ?? 0} items in your cart
                        </p>

                        {!hasProducts ? (
                            <div className="text-center text-gray-500 mt-10 text-lg">
                                No products in your cart
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start mt-6">
                                {/* Cart Items */}
                                <div className="lg:col-span-2 space-y-4">
                                    {cartData?.data.products.map((product) => (
                                        <Card
                                            key={product._id}
                                            className="flex gap-4 rounded-xl border p-4 shadow-sm"
                                        >
                                            <img
                                                src={product.product.imageCover}
                                                alt={product.product.title}
                                                className="w-24 h-24 rounded-lg object-cover md:w-28 md:h-28"
                                            />

                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                                                    <div className="min-w-0">
                                                        <h3 className="font-semibold md:text-lg line-clamp-2">
                                                            {product.product.title}
                                                        </h3>
                                                        <p className="text-sm text-muted-foreground mt-1">
                                                            {product.product.brand.name} •{" "}
                                                            {product.product.category.name}
                                                        </p>
                                                    </div>
                                                    <div className="shrink-0 text-right">
                                                        <div className="font-semibold text-green-600">
                                                            {formatCurrency(product.price)}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="mt-3 flex items-center justify-between">
                                                    {/* Quantity */}
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() =>
                                                                updateQuantity(
                                                                    product.product._id,
                                                                    product.count - 1
                                                                )
                                                            }
                                                            aria-label="decrease"
                                                            className="size-8 rounded-lg border hover:bg-accent flex items-center justify-center"
                                                        >
                                                            <Minus className="size-4" />
                                                        </button>
                                                        <span className="w-6 text-center font-medium">
                                                            {product.count}
                                                        </span>
                                                        <button
                                                            onClick={() =>
                                                                updateQuantity(
                                                                    product.product._id,
                                                                    product.count + 1
                                                                )
                                                            }
                                                            aria-label="increase"
                                                            className="size-8 rounded-lg border hover:bg-accent flex items-center justify-center"
                                                        >
                                                            <Plus className="size-4" />
                                                        </button>

                                                    </div>

                                                    <button
                                                        disabled={removingId === product.product._id}
                                                        onClick={() => removecartItem(product.product._id)}
                                                        aria-label="remove"
                                                        className="text-destructive hover:underline text-sm cursor-pointer"
                                                    >
                                                        {removingId === product.product._id && (
                                                            <Loader2 className="animate-spin inline-block mr-1" />
                                                        )}
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        </Card>
                                    ))}
                                </div>

                                {/* Order Summary */}
                                <div className="lg:col-span-1 sticky top-20">
                                    <Card className="w-full shadow-md rounded-2xl border p-4">
                                        <CardHeader>
                                            <CardTitle className="text-lg font-semibold">
                                                Order Summary
                                            </CardTitle>
                                        </CardHeader>

                                        <CardContent className="space-y-3 text-sm text-gray-600">
                                            <div className="flex justify-between">
                                                <span>Subtotal ({cartData?.numOfCartItems} items)</span>
                                                <span className="font-medium text-gray-800">
                                                    {formatCurrency(cartData?.data.totalCartPrice!)}
                                                </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Shipping</span>
                                                <span className="font-medium text-gray-800">Free</span>
                                            </div>

                                            <hr className="my-2" />

                                            <div className="flex justify-between text-base font-semibold">
                                                <span>Total</span>
                                                <span className="text-green-600">
                                                    {formatCurrency(cartData?.data.totalCartPrice!)}
                                                </span>
                                            </div>
                                        </CardContent>

                                        <CardFooter>
                                            <ChackOut cartid={cartData.cartId} />
                                        </CardFooter>
                                        <CardFooter>
                                            <Button className="w-full mt-3 h-11 rounded-2xl border bg-green-600 hover:bg-green-700 text-white">
                                                Continue Shopping
                                            </Button>
                                        </CardFooter>
                                        <CardFooter>
                                            <Button
                                                onClick={clearCart}
                                                className="w-full mt-3 h-11 rounded-2xl border bg-red-600 hover:bg-red-700 text-white"
                                            >
                                                Clear Cart
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                </div>
                            </div>
                        )}
                    </div>
                )
            ) : (
                ""
            )}
        </>
    )
}




