"use client";

import { motion, AnimatePresence } from "motion/react";

import { X } from "lucide-react";
import { useState } from "react";


export default function AuthModal() {
    const [AuthModal, setAuthMode]=useState(true)
    return (
        <motion.div 
         initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl" >
                <div className="flex items-center justify-between">

                    <div className="flex items-center gap-2">
                        <img
                            src="/linkoralogo.png"
                            alt="Linkora"
                            className="h-9 w-9 object-contain"
                        />
                        <span className="text-xl font-bold text-gray-900">
                            Linkora
                        </span>
                    </div>

                    <button className="rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-900">
                        <X size={20} />
                    </button>
                </div>
                <div className="mt-8 space-y-2">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Welcome back
                    </h2>

                    <p className="text-sm text-gray-500">
                        Sign in to continue your conversations.
                    </p>
                </div>
                <div className="mt-6 space-y-2">
                    <label
                        htmlFor="email"
                        className="text-sm font-medium text-gray-700"
                    >
                        Email address
                    </label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>
                <div className="mt-4 space-y-2">
                    <label
                        htmlFor="password"
                        className="text-sm font-medium text-gray-700"
                    >
                        Password
                    </label>

                    <input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>
                <div className="mt-3 flex justify-end">
                    <button className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-800">
                        Forgot password?
                    </button>
                </div>
                <button
                    type="button"
                    className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700 active:scale-[0.98]"
                >
                    Login
                </button>
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-500">
                        Don't have an account?{" "}
                        <button
                            type="button"
                            className="font-semibold text-blue-600 transition-colors hover:text-blue-800"
                        >
                            Sign up
                        </button>
                    </p>
                </div>
            </motion.div>
        </motion.div>
    );
}
