import React from 'react'
import Image from 'next/image'

// استدعاء الصور
import amazonPay from '../../../public/Amazon_Pay_logo.png'
import masterCard from '../../../public/MasterCard-Logo.png'
import payPal from '../../../public/PayPal.png'
import googlePlay from '../../../public/get-it-on-google-play-badge.png'
import appleStore from '../../../public/get-it-on-apple-store.png'
export default function page() {
    return <>
        <div>
            <footer className="w-full bg-[#f5f5fac9]  text-left text-black z-40 font-bold px-4 py-3.5 shadow-inner">
                <h1 className="text-xl sm:text-2xl font-extrabold">Get The FreshCart app</h1>
                <p className="my-2.5 text-slate-600 text-sm sm:text-base font-normal">We Will Send You A Link, Open It On Your Phone To Download The App..</p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-3">
                    <input placeholder="Email" className="flex-1 p-2 border border-gray-500 rounded-md outline-emerald-400" type="email" />
                    <button className="bg-green-400 py-2 px-5 text-white rounded-xl w-full sm:w-auto">Share App Link</button>
                </div><div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                    <div className="flex flex-wrap items-center gap-4"><span className="text-sm md:text-lg font-medium">Payment Partners</span>
                        <Image className="w-100" src={amazonPay} alt="Amazon Pay" />
                    </div>
                    <div className="col-1 p-0 me-2">
                        <Image className="w-100" src={masterCard} alt="MasterCard" />
                    </div>
                    <div className="col-1 p-0 me-2">
                        <Image className="w-100" src={payPal} alt="PayPal" />
                    </div><div className="flex flex-wrap items-center justify-center lg:justify-end gap-3"><span className="text-sm md:text-lg font-medium">Get Deliveries With FreshCart</span><Image className="w-100" src={appleStore} alt="Apple Store" />
                    </div>
                    <div className="col-2 p-0">
                        <Image className="w-100" src={googlePlay} alt="Google Play" /></div></div></footer>
        </div>
    </>
}

