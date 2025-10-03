"use client"
import React, { useRef } from "react"
import { Button } from "../ui/button"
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
import toast from "react-hot-toast"

export default function Checkout({ cartid }: { cartid: string }) {
    let detailsInput = useRef<HTMLInputElement | null>(null)
    let cityInput = useRef<HTMLInputElement | null>(null)
    let phoneInput = useRef<HTMLInputElement | null>(null)

    const token =
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ODY1YmQ2NDA5YTQ0MzA0MTkxNzU5NiIsIm5hbWUiOiJBaG1lZCBBYmQgQWwtTXV0aSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzU4NDg1MDc3LCJleHAiOjE3NjYyNjEwNzd9.F7GFLfohcmS59w7EVpzPNpGA1jUS3j3jCzNR5jFDz-o"


    async function checkoutCash() {
        const shippingAddress = {
            details: detailsInput.current?.value,
            city: cityInput.current?.value,
            phone: phoneInput.current?.value,
        }

        let response = await fetch(
            `https://ecommerce.routemisr.com/api/v1/orders/${cartid}`,
            {
                method: "POST",
                body: JSON.stringify({ shippingAddress }),
                headers: {
                    token,
                    "Content-Type": "application/json",
                },
            }
        )

        let data = await response.json()
        console.log("Cash Order:", data)
        toast.success("Order placed successfully with Cash on Delivery")
    }


    async function checkoutVisa() {
        const shippingAddress = {
            details: detailsInput.current?.value,
            city: cityInput.current?.value,
            phone: phoneInput.current?.value,
        }

        let response = await fetch(
            `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartid}?url=http://localhost:3000`,
            {
                method: "POST",
                body: JSON.stringify({ shippingAddress }),
                headers: {
                    token,
                    "Content-Type": "application/json",
                },
            }
        )

        let data = await response.json()
        console.log("Visa Checkout:", data)

        if (data?.session?.url) {
            window.location.href = data.session.url
        } else {
            alert("Something went wrong with Visa checkout")
        }
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="w-full bg-green-600 hover:bg-green-700 mt-3 h-11 rounded-2xl border text-white">
                    Proceed to Checkout
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add Address</DialogTitle>
                    <DialogDescription>Please add your shipping info</DialogDescription>
                </DialogHeader>

                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                    }}
                    className="grid gap-4"
                >
                    <div className="grid gap-3">
                        <Label htmlFor="city">City</Label>
                        <Input ref={cityInput} id="city" name="city" />
                    </div>
                    <div className="grid gap-3">
                        <Label htmlFor="details">Details</Label>
                        <Input ref={detailsInput} id="details" name="details" />
                    </div>
                    <div className="grid gap-3">
                        <Label htmlFor="phone">Phone</Label>
                        <Input ref={phoneInput} id="phone" name="phone" />
                    </div>

                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="button" onClick={checkoutCash}>
                            Cash
                        </Button>
                        <Button type="button" onClick={checkoutVisa}>
                            Visa
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}

