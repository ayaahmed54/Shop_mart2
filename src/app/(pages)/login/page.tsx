

import React from 'react'
import { LoginForm } from './_components/LoginForm/LoginForm'

export default function login() {
    return <>
        <div className="flex flex-col min-h-[70vh] gap-6 justify-center items-center">
            <h1 className='text-3xl font-bold'>Welcome Back!</h1>
            <LoginForm />
        </div>
    </>
}
