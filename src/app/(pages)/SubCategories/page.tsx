

import React from "react";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import Link from "next/link";

interface SubCategory {
    _id: string;
    name: string;
    slug: string;
    category: string;
    createdAt: string;
}

export default async function SubCategoriesPage() {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/subcategories", {
        next: { revalidate: 10 * 60 },
    });

    const res = await response.json();
    const subcategories: SubCategory[] = res.data || [];

    if (!subcategories || subcategories.length === 0) {
        return <p className="text-center text-gray-500">No Subcategories Found</p>;
    }

    return (
        <div className="container mx-auto mt-10">
            <h1 className="text-2xl font-bold mb-6">All Subcategories</h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {subcategories.map((sub) => (
                    <Link key={sub._id} href={`/subcategories/${sub._id}`}>
                        <Card className="hover:shadow-md transition rounded-lg p-4 cursor-pointer">
                            <CardHeader>
                                <CardTitle className="text-base">{sub.name}</CardTitle>
                                <CardDescription>Slug: {sub.slug}</CardDescription>
                                <CardDescription className="text-sm text-gray-500">
                                    Category ID: {sub.category}
                                </CardDescription>
                            </CardHeader>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
}


