"use client";

import { useSession, signOut } from "next-auth/react";
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function ProfilePage() {
    const { data: session, status } = useSession();

    if (status === "loading") {
        return <div className="p-10 text-center">Loading...</div>;
    }

    if (!session) {
        return (
            <div className="p-10 text-center">
                <p>You are not logged in.</p>
            </div>
        );
    }

    const user = session.user;

    return (
        <div className="flex justify-center items-center min-h-[80vh] p-6">
            <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg flex flex-col items-center gap-6">
                {/* صورة افتراضية */}
                <div className="w-28 h-28 rounded-full bg-gray-200 shadow-inner flex items-center justify-center text-3xl font-bold text-gray-500">
                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>

                <h1 className="text-2xl font-bold">{user?.name}</h1>

                <p className="text-gray-500">{user?.email}</p>

                <div className="flex gap-4 mt-4">
                    {/* زر تغيير الباسورد باستخدام API forgotPasswords */}
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                Change Password
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[400px]">
                            <DialogHeader>
                                <DialogTitle>Change Password</DialogTitle>
                            </DialogHeader>

                            <div className="flex flex-col gap-3 mt-4">
                                <p className="text-sm text-gray-600">
                                    We will send a reset password email to:
                                </p>
                                <Input
                                    type="email"
                                    value={user?.email || ""}
                                    disabled
                                />
                            </div>

                            <DialogFooter>
                                <Button
                                    onClick={async () => {
                                        try {
                                            const res = await fetch(
                                                "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
                                                {
                                                    method: "POST",
                                                    headers: { "Content-Type": "application/json" },
                                                    body: JSON.stringify({ email: user?.email }),
                                                }
                                            );

                                            const data = await res.json();

                                            if (res.ok) {
                                                alert("Reset link sent to your email ✅");
                                            } else {
                                                alert(data?.message || "Error sending reset link");
                                            }
                                        } catch (err) {
                                            alert("Something went wrong");
                                        }
                                    }}
                                >
                                    Send Reset Link
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>

                    {/* زر تسجيل الخروج */}
                    <Button
                        onClick={() => signOut()}
                        className="bg-red-600 hover:bg-red-700"
                    >
                        Logout
                    </Button>
                </div>
            </div>
        </div>
    );
}



