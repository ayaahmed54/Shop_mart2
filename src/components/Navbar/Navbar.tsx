"use client"

import Link from "next/link"
import React, { useContext } from "react"
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Heart, Loader2, ShoppingCart, User2Icon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { CartContext } from "../context/CartContex"
import { signOut, useSession } from "next-auth/react"

export default function Navbar() {
    const { iaLoading, cartData } = useContext(CartContext)
    let session = useSession();
    console.log(session);

    return (
        <nav className="bg-white shadow-sm border-b sticky top-0">
            <div className="container mx-auto px-4 py-3">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="text-2xl font-bold text-green-600 hover:text-green-700 transition"
                    >
                        ShopMart
                    </Link>

                    {/* Main Navigation */}
                    <NavigationMenu>
                        <NavigationMenuList className="gap-6 text-gray-700 font-medium">
                            <NavigationMenuItem>
                                <NavigationMenuLink asChild>
                                    <Link
                                        href="/products"
                                        className="transition"
                                    >
                                        Products
                                    </Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                            <NavigationMenuItem>
                                <NavigationMenuLink asChild>
                                    <Link
                                        href="/categories"
                                        className="transition"
                                    >
                                        Categories
                                    </Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                            <NavigationMenuItem>
                                <NavigationMenuLink asChild>
                                    <Link
                                        href="/brands"
                                        className="transition"
                                    >
                                        Brands
                                    </Link>

                                </NavigationMenuLink >

                            </NavigationMenuItem>
                            <NavigationMenuItem>
                                <NavigationMenuLink>
                                    <Link
                                        href="/wishlist"
                                        className="transition"
                                    >
                                        Wishlist
                                    </Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>


                    <div className="flex items-center gap-6">
                        {session.status == 'authenticated' &&
                            <h2> Hi, {session.data.user.name}</h2>}
                        <DropdownMenu>
                            <DropdownMenuTrigger className="outline-0">
                                <User2Icon className="size-6 text-gray-700 transition" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-40 shadow-md rounded-xl">
                                <DropdownMenuLabel className="font-semibold">
                                    My Account
                                </DropdownMenuLabel>
                                {session.status == 'authenticated' ? <>
                                    <Link href="/profile">
                                        <DropdownMenuItem>Profile</DropdownMenuItem>
                                    </Link>
                                    <DropdownMenuItem className="text-red-500 hover:text-red-600" onClick={() => signOut({
                                        callbackUrl: '/'
                                    })}>
                                        Logout
                                    </DropdownMenuItem>

                                </> : <>
                                    <Link href="/login">
                                        <DropdownMenuItem >Login</DropdownMenuItem>
                                    </Link>
                                    <Link href="/rejester">
                                        <DropdownMenuItem>Register</DropdownMenuItem>
                                    </Link>
                                </>}

                                <DropdownMenuSeparator />



                            </DropdownMenuContent>
                        </DropdownMenu>


                        <div className="relative">
                            {session.status == 'authenticated' &&
                                <Link href="/cart" className="relative flex items-center">
                                    <ShoppingCart className="size-6 text-gray-700 hover:text-green-600 transition" />
                                    <Badge
                                        variant="default"
                                        className="absolute -top-2 -right-2 size-5 flex items-center justify-center rounded-full bg-green-600 text-white text-xs shadow"
                                    >
                                        {iaLoading ? (
                                            <Loader2 className="animate-spin size-3" />
                                        ) : (
                                            cartData?.numOfCartItems ?? 0
                                        )}
                                    </Badge>
                                </Link>}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

