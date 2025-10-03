// app/categories/page.tsx

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Category } from "@/interfaces";

export default async function CategoriesPage() {
    const response = await fetch(`${process.env.NEXT_API}/categories`, {
        next: { revalidate: 10 * 60 },
    });
    const { data: categories }: { data: Category[] } = await response.json();

    return (
        <section className="container mx-auto px-4 py-10">
            {/* Title */}
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-800">Shop by Categories</h2>
                <p className="text-gray-500 mt-2">
                    Discover a wide variety of categories to explore
                </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {categories.map((category) => (
                    <Link key={category._id} href={`/categories/${category._id}`}>
                        <div className="group cursor-pointer rounded-lg border border-gray-200 hover:shadow-lg transition overflow-hidden bg-white">
                            {/* Image */}
                            <div className="relative w-full h-40 overflow-hidden">

                                <Image
                                    className="w-full object-cover rounded-t-lg"
                                    src={category.image}
                                    alt={category.name}
                                    width={300}
                                    height={300}
                                />
                            </div>

                            {/* Text */}
                            <div className="p-4 text-center">
                                <h3 className="text-lg font-semibold text-gray-700 group-hover:text-green-600 transition">
                                    {category.name}
                                </h3>
                                {category.slug && (
                                    <p className="text-sm text-gray-500 mt-1">{category.slug}</p>
                                )}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}

