"use client"
import React from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import product from "./(pages)/products/page"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ================= HERO SECTION ================= */}
      <section className="bg-green-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Your One-Stop Shop for Everything You Need
        </h1>
        <p className="text-lg mb-6">
          Discover thousands of products at unbeatable prices, delivered to your door.
        </p>
        <div className="flex gap-4 justify-center">
          <Button className="bg-white text-green-600 hover:bg-gray-200">
            Shop Now
          </Button>
          <Button className="bg-transparent border border-white hover:bg-white hover:text-green-600">
            View Categories
          </Button>
        </div>
      </section>

      <section className="py-14 px-6">
        <h2 className="text-2xl font-bold text-center mb-10">
          Exclusive Deals Just for You
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-yellow-100 rounded-xl shadow p-8 text-center">
            <h3 className="text-xl font-semibold mb-3">Up to 50% Off</h3>
            <p>On selected electronics & gadgets</p>
            <Button className="mt-4" >Shop Now</Button>
          </div>
          <div className="bg-blue-100 rounded-xl shadow p-8 text-center">
            <h3 className="text-xl font-semibold mb-3">Buy 1 Get 1 Free</h3>
            <p>Fashion & Accessories Collection</p>
            <Button className="mt-4">Shop Offers</Button>
          </div>
        </div>
      </section>


    </div>
  )
}

