'use client'
import React from 'react'
import { motion } from "motion/react"
import { div } from 'motion/react-client'
import Image from 'next/image'
function Navbar() {
    return (
        <>
            <nav  className='flex items-center justify-between  px-4 sm:px-8 py-4 bg-white border-b border-gray-100'>

                <div className='flex items-center py-4 px-4 gap-2'>
                    <Image
                        src="/linkoralogo.png" alt="linkora" width={40} height={40}


                    />

                    <h1 className='text-2xl font-bold text-gray-600'>Linkora</h1>
                </div>
                <div  className='flex items-center gap-6 px-8 py-4 bg-white'>
                    <motion.a 
                        href="/login"
                        whileHover={{ color: "#2563eb", scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                        className="text-gray-600"
                    >
                        Login
                    </motion.a>
                    <motion.a
                        href="/singup"
                        whileHover={{ color: "#2563eb", scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                        className="text-gray-600"
                    >
                        SignUp
                    </motion.a>
                </div>
            </nav>
        </>
    )
}

export default Navbar
