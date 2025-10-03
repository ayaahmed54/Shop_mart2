"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
    const { data: session, status } = useSession();
    const [wishlist, setWishlist] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const token = session?.user.name

    const fetchWishlist = async () => {
        try {
            const res = await fetch(
                "https://ecommerce.routemisr.com/api/v1/wishlist",
                {
                    headers: {
                        token: token || "",
                    },
                }
            );

            const data = await res.json();
            setWishlist(data?.data || []);
        } catch (error) {
            console.error("Error fetching wishlist:", error);
        } finally {
            setLoading(false);
        }
    };

    const removeFromWishlist = async (productId: string) => {
        try {
            const res = await fetch(
                `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
                {
                    method: "DELETE",
                    headers: {
                        token: token || "",
                    },
                }
            );

            if (res.ok) {
                setWishlist((prev) => prev.filter((item) => item.id !== productId));
            } else {
                alert("Error deleting item");
            }
        } catch (error) {
            console.error("Error removing product:", error);
        }
    };

    useEffect(() => {
        if (token) fetchWishlist();
    }, [token]);

    if (status === "loading" || loading) {
        return <div className="p-10 text-center">Loading...</div>;
    }

    if (!session) {
        return (
            <div className="p-10 text-center">
                <p>You are not logged in.</p>
            </div>
        );
    }

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">My Wishlist</h1>

            {wishlist.length === 0 ? (
                <p className="text-gray-600">Your wishlist is empty.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {wishlist.map((item: any) => (
                        <div
                            key={item.id}
                            className="border rounded-xl shadow-md p-5 flex flex-col items-center gap-3"
                        >
                            <img
                                src={item.imageCover}
                                alt={item.title}
                                className="w-40 h-40 object-cover rounded-md"
                            />
                            <h2 className="font-semibold text-center">{item.title}</h2>
                            <p className="text-gray-600">{item.price} EGP</p>

                            <Button
                                variant="destructive"
                                className="w-full"
                                onClick={() => removeFromWishlist(item.id)}
                            >
                                Remove
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
