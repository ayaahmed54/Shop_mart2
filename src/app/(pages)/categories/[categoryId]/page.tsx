

import React from "react";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

interface Category {
    _id: string;
    name: string;
    image: string;
    slug: string;
    createdAt: string;
    updatedAt: string;
}

interface SubCategory {
    _id: string;
    name: string;
    slug: string;
    category: string;
}

interface CategoryPageProps {
    params: {
        categoryId: string;
    };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { categoryId } = params;

    // 🟢 Fetch all categories
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/categories", {
        next: { revalidate: 10 * 60 },
    });

    const res = await response.json();
    const categories: Category[] = res.data || [];

    // 🟡 Find specific category
    const category = categories.find((cat) => cat._id === categoryId);

    if (!category) {
        return <p className="text-center mt-10 text-red-500">Category not found</p>;
    }

    // 🟢 Fetch subcategories for this category
    const subRes = await fetch(
        `${process.env.NEXT_API}categories/${categoryId}/subcategories`,
        { next: { revalidate: 10 * 60 } }
    );
    const subJson = await subRes.json();
    const subcategories: SubCategory[] = subJson.data || [];

    return (
        <div className="container mx-auto mt-10 space-y-10">
            {/* Main Category Card */}
            <div className="flex justify-center">
                <Card className="w-full max-w-md shadow-lg rounded-lg overflow-hidden">
                    <Image
                        src={category.image}
                        alt={category.name}
                        width={400}
                        height={300}
                        className="w-full h-60 object-cover"
                    />
                    <CardHeader>
                        <CardTitle className="text-2xl">{category.name}</CardTitle>
                        <CardDescription>Slug: {category.slug}</CardDescription>
                        <CardDescription className="text-sm text-gray-500">
                            Created At: {new Date(category.createdAt).toLocaleDateString()}
                        </CardDescription>
                    </CardHeader>
                </Card>
            </div>

            {/* Subcategories Grid */}
            <div>
                <h2 className="text-xl font-semibold mb-4">Subcategories</h2>
                {subcategories.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {subcategories.map((sub) => (
                            <Link key={sub._id} href={`/subcategories/${sub._id}`}>
                                <Card className="hover:shadow-md transition rounded-lg p-4 cursor-pointer">
                                    <CardHeader>
                                        <CardTitle className="text-base">{sub.name}</CardTitle>
                                        <CardDescription>Slug: {sub.slug}</CardDescription>
                                    </CardHeader>
                                </Card>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500">
                        No subcategories found for this category.
                    </p>
                )}
            </div>
        </div>
    );
}




