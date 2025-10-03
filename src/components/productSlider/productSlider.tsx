"use client";
import React from "react";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";

interface ProductSliderProps {
    images: string[];
    altContent: string;
}

export default function productSlider({ images, altContent }: ProductSliderProps) {
    return (
        <Carousel
            opts={{
                loop: true,
            }}
            plugins={[
                Autoplay({
                    delay: 2000,
                }),
            ]}
        >
            <CarouselContent>
                {images.map((img, index) => (
                    <CarouselItem key={index}>
                        <Image
                            src={img}
                            className="w-full"
                            alt={altContent}
                            width={400}
                            height={400}
                        />
                    </CarouselItem>
                ))}
            </CarouselContent>
        </Carousel>
    );
}
