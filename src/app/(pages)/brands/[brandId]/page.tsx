// app/brands/[brandId]/page.tsx

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface Brand {
    _id: string;
    name: string;
    image?: string;
    slug?: string;
}

interface BrandPageProps {
    params: {
        brandId: string;
    };
}

export default async function BrandPage({ params }: BrandPageProps) {
    const { brandId } = params;

    // 🟢 Fetch specific brand
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${brandId}`, {
        next: { revalidate: 10 * 60 }, // ISR cache
    });

    const res = await response.json();
    console.log("Specific brand res:", res);

    if (!res?.data) {
        return <p>Brand not found</p>;
    }

    const brand: Brand = res.data;

    return (
        <div className="flex justify-center mt-10">
            <Card className="w-full max-w-md shadow-lg rounded-lg overflow-hidden">
                {brand.image && (
                    <img
                        src={brand.image}
                        alt={brand.name}
                        className="w-full h-60 object-cover"
                    />
                )}
                <CardHeader>
                    <CardTitle className="text-2xl">{brand.name}</CardTitle>
                    {brand.slug && <CardDescription>Slug: {brand.slug}</CardDescription>}
                </CardHeader>
            </Card>
        </div>
    );
}

