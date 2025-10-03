import { Product } from '@/interfaces/product';
import React from 'react'
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCartIcon, StarHalfIcon } from 'lucide-react';
import Link from 'next/link';
import next from 'next';
import { revalidatePath } from 'next/cache';
import MainExtan from '@/components/MainExten/MainExtan';

import AddToCard from '@/components/AddToCard/addtocard';





export default async function product() {
    const response = await fetch(`${process.env.NEXT_API}/products`, {
        next: { revalidate: 10 * 60 }
    }
    );
    const { data: products }: { data: Product[] } = await response.json();
    console.log(products[0]);

    return <>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {products.map((product) => (
                <div key={product._id} className="">
                    <Card className="w-full">
                        <Link href={"/products/" + product.id}>
                            <Image
                                className="w-full object-cover rounded-t-lg"
                                src={product.imageCover}
                                alt={product.title}
                                width={300}
                                height={300}
                            />
                            <CardHeader>
                                <CardTitle>{product.title.split(" ", 2)}</CardTitle>
                                <CardDescription>{product.category.name}</CardDescription>
                                <CardAction>{product.brand.name}</CardAction>
                            </CardHeader>
                            <CardContent className="flex justify-between items-center">
                                <div className="flex justify-between">
                                    <div className="flex gap-1">
                                        <MainExtan />

                                    </div>
                                    <p>{product.ratingsAverage}</p>
                                </div>
                                <p className="pt-2">
                                    Price: <span className="font-bold">{product.price}</span> EGP
                                </p>
                            </CardContent>
                        </Link>
                        <AddToCard productId={product._id} />
                    </Card>
                </div>
            ))}
        </div>

    </>
}
