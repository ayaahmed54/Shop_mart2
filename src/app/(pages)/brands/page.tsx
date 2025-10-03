// app/brands/page.tsx

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";

interface Brand {
    _id: string;
    name: string;
    image?: string;
}

export default async function BrandsPage() {
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/brands", {
        next: { revalidate: 10 * 60 },
    });
    const res = await response.json();
    console.log("All brands res:", res);

    const brands: Brand[] = res.data;

    if (!brands || brands.length === 0) {
        return <p>No brands found</p>;
    }

    return (
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-5 py-12 px-4">
            {brands.map((brand) => (
                <Link key={brand._id} href={`/brands/${brand._id}`}>
                    <Card className="hover:shadow-lg transition rounded-lg overflow-hidden shadow-md dark:shadow-sm relative  group" >
                        {brand.image && (
                            <img
                                src={brand.image}
                                alt={brand.name}
                                className="w-full h-40 object-cover"
                            />
                        )}
                        <CardHeader>
                            <CardTitle className="text-lg">{brand.name}</CardTitle>
                        </CardHeader>
                    </Card>
                </Link>
            ))}
        </div>
    );
}

