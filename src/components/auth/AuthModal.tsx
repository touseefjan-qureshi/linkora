"use client";
import { signIn } from "next-auth/react";
import { motion, AnimatePresence } from "motion/react";

import { X } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";


type AuthModalProps = {
    mode: "login" | "signup"
    onClose: () => void;
    onLogin: () => void;
    onSignup: () => void;
};
export default function AuthModal({ mode, onClose, onLogin, onSignup }: AuthModalProps) {
    const isLogin = mode === "login";
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSignup = async () => {
        try {
            setIsLoading(true);
           

            const response = await fetch("/api/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    firstName,
                    lastName,
                    email,
                    password,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                alert("Account created successfully!");
            } else {
                alert(data.message);
            }

        } catch (error) {
            console.error("Signup error:", error);
        } finally {
            setIsLoading(false);
        }
    };
//     const handleLogin = async () => {
//   try {
//     setIsLoading(true);

//     const response = await fetch("/api/auth/login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         email,
//         password,
//       }),
//     });

//     const data = await response.json();

//     if (response.ok) {
//       alert("Login successful!");
//     } else {
//       alert(data.message);
//     }
//   } catch (error) {
//     console.error("Login error:", error);
//   } finally {
//     setIsLoading(false);
//   }
// };
    
   const handleLogin = async () => {
  try {
    setIsLoading(true);
 
    const result = await signIn("credentials", {
  email,
  password,
  redirect: false,
});

if (result?.ok) {
  router.push("/chat");
  router.refresh();
} else {
  console.log("Login failed:", result?.error);
}
  } catch (error) {
    console.error("Login error:", error);
  } finally {
    setIsLoading(false);
  }
};
    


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

                    <button onClick={onClose} className="rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-900">
                        <X size={20} />

                    </button>
                </div>
                <div className="mt-8 space-y-2">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        {isLogin ? "Welcome back" : "Create your account"}
                    </h2>

                    <p className="text-sm text-gray-500">
                        {isLogin
                            ? "Sign in to continue your conversations."
                            : "Create an account and start connecting."}
                    </p>
                </div>
                {!isLogin && (<div className="mt-4 space-y-2">
                    <label

                        className="text-sm font-medium text-gray-700"
                    >
                        First Name
                    </label>

                    <input
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        id="first name"
                        type="string"
                        placeholder="Enter your first name"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>)} {!isLogin && (<div className="mt-4 space-y-2">
                    <label
                        htmlFor="last name"
                        className="text-sm font-medium text-gray-700"
                    >
                        Last Name
                    </label>

                    <input
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        id="last name"
                        type="string"
                        placeholder="Enter you last name"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>)}
                <div className="mt-6 space-y-2">
                    <label
                        htmlFor="email"
                        className="text-sm font-medium text-gray-700"
                    >
                        Email address
                    </label>

                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>
                {/* {!isLogin && (<div className="mt-4 space-y-2">
                    <label
                        htmlFor="password"
                        className="text-sm font-medium text-gray-700"
                    >
                        Conform Password
                    </label>

                    <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>)} */}


                {isLogin && (
                    <div className="mt-3 flex justify-end">
                        <button className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-800">
                            Forgot password?
                        </button>
                    </div>
                )}
                <button
                    onClick={isLogin ? handleLogin : handleSignup}
                    type="button"
                    className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700 active:scale-[0.98]"
                >
                    {isLoading
                        ? "Creating Account..."
                        : isLogin
                            ? "Login"
                            : "Create Account"}
                </button>
                {isLogin && (
                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-500">
                            Don't have an account?{" "}
                            <button
                                onClick={onSignup}


                                type="button"
                                className="font-semibold text-blue-600 transition-colors hover:text-blue-800"
                            >
                                Sign up
                            </button>
                        </p>
                    </div>
                )}
            </motion.div>


        </motion.div>




    );
}
