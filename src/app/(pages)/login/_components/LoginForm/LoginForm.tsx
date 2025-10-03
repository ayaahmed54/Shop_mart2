"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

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
import { Card } from "@/components/ui/card"
import { useState } from "react"
import { Loader2 } from "lucide-react"
import { signIn } from "next-auth/react"
import { useSearchParams } from "next/navigation"

const formSchema = z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(1, "Password is required")
})

type LoginFields = z.infer<typeof formSchema>

export function LoginForm() {
    const searchParmas = useSearchParams();

    const [isLoading, setIsLoading] = useState(false)
    const [apiError, setApiError] = useState<string | null>(searchParmas.get('error') || null)

    const login = useForm<LoginFields>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: ""
        },
    })


    async function onSubmit(values: LoginFields) {
        setIsLoading(true)
        setApiError(null)

        const payload = await signIn("credentials", {
            email: values.email,
            password: values.password,
            redirect: false
        })

        if (payload?.error) {
            setApiError(payload.error)
        } else {
            window.location.replace('/')
        }
        setIsLoading(false)
    }

    return (
        <Card className="p-5 w-sm">
            {apiError && <h2 className="text-2xl text-red-400">{apiError}</h2>}
            <Form {...login}>
                <form onSubmit={login.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={login.control}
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
                        control={login.control}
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

                    <Button disabled={isLoading} className="w-full" type="submit">
                        {isLoading && <Loader2 className="animate-spin mr-2 h-4 w-4" />}
                        Login
                    </Button>
                </form>
            </Form>
        </Card>
    )
}

