"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Loader2 } from "lucide-react"

const formSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    rePassword: z.string().min(6, "Re-password is required"),
    phone: z.string().min(10, "Phone is required"),
})

type RegisterFields = z.infer<typeof formSchema>

export default function RegisterPage() {
    const [apiError, setApiError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    const registerForm = useForm<RegisterFields>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            rePassword: "",
            phone: "",
        },
    })

    async function onSubmit(values: RegisterFields) {
        setLoading(true)
        setApiError(null)

        try {
            const res = await fetch(
                `${process.env.NEXT_API}auth/signup`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(values),
                }
            )

            const payload = await res.json()

            if (!res.ok) {
                setApiError(payload.message || "Something went wrong")
            } else {
                window.location.href = "/login"
            }
        } catch (err: any) {
            setApiError("Server error")
        }

        setLoading(false)
    }

    return (
        <div className="flex justify-center items-center min-h-screen">
            <Card className="p-6 w-full max-w-md shadow-2xl rounded-2xl">
                <h1 className="text-2xl text-center mb-4">Register Now</h1>

                {apiError && (
                    <span className="text-center text-red-500 block mb-2">{apiError}</span>
                )}

                <Form {...registerForm}>
                    <form
                        onSubmit={registerForm.handleSubmit(onSubmit)}
                        className="flex flex-col gap-4"
                    >
                        <FormField
                            control={registerForm.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input type="text" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={registerForm.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input type="email" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={registerForm.control}
                            name="phone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Phone</FormLabel>
                                    <FormControl>
                                        <Input type="tel" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={registerForm.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input type="password" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={registerForm.control}
                            name="rePassword"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Re-password</FormLabel>
                                    <FormControl>
                                        <Input type="password" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div>
                            <Button disabled={loading} type="submit" className="w-full">
                                {loading && <Loader2 className="animate-spin mr-2 h-4 w-4" />}
                                Register
                            </Button>
                            <div className="mt-2 text-center">
                                if you have an account please{" "}
                                <Link href="/login" className="text-blue-600">
                                    signIn
                                </Link>
                            </div>
                        </div>
                    </form>
                </Form>
            </Card>
        </div>
    )
}

