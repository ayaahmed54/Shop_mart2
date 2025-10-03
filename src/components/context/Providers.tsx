"use client"

import { SessionProvider } from 'next-auth/react'
import React, { ReactNode } from 'react'
import CarContextProvider from './CartContex'
import Navbar from '../Navbar/Navbar'
import { Toaster } from 'react-hot-toast'
import Footer from '../Footer/footer'

export default function Providers({ children }: { children: ReactNode }) {
    return <>
        <SessionProvider>
            <CarContextProvider>
                <Navbar />
                <main className="containar mx-auto py-14">
                    <Toaster />

                    {children}
                </main></CarContextProvider>
            <Footer />
        </SessionProvider>
    </>
}
