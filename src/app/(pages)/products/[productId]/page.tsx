import { Product } from '@/interfaces';
import { Params } from 'next/dist/server/request/params'
import React from 'react'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import MainExtan from '@/components/MainExten/MainExtan';
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCartIcon } from 'lucide-react';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from 'embla-carousel-autoplay';
import ProductSlider from '@/components/productSlider/productSlider';
import AddToCard from '@/components/AddToCard/addtocard';

export default async function productDetails({ params }: { params: Params }) {
    // ✅ شيل await هنا
    const { productId } = params;

    // ✅ عدل الـ endpoint
    const response = await fetch(`${process.env.NEXT_API}/products/${productId}`);
    const { data: product }: { data: Product } = await response.json();

    return (
        <Card className='grid md:grid-cols-3 items-center '>
            <div className='col-span-1'>
                <ProductSlider images={product.images} altcomtent={product.title} />
            </div>
            <div className='md:col-span-2 space-y-4 py-4'>
                <CardHeader>
                    <CardDescription>{product.brand?.name}</CardDescription>
                    <CardTitle className='text-2xl'>{product.title}</CardTitle>
                    <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <CardDescription>{product.category?.name}</CardDescription>
                    <div className='flex justify-between items-center mt-3'>
                        <p className='flex gap-1'>
                            <MainExtan />
                            <span>{product.ratingsAverage}</span>
                        </p>
                        <p className='flex gap-1'>
                            Rating<span>{product.ratingsQuantity}</span>
                        </p>
                    </div>
                    <div className='flex justify-between items-center mt-3'>
                        <p className='flex gap-1'>
                            Quantity <span>{product.quantity}</span>
                        </p>
                        <p className='flex gap-1'>
                            EGP<span className='text-xl font-semibold'>{product.price}</span>
                        </p>
                    </div>
                </CardContent>

                <AddToCard productId={product._id} />
            </div>
        </Card>
    );
}

