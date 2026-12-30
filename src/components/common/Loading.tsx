
"use client";

import { motion } from "motion/react";
import { LoaderCircle } from "lucide-react";

type LoadingProps = {
  message?: string;
  size?: "sm" | "md" | "lg";
  fullScreen?: boolean;
};

const sizeClasses = {
  sm: "h-5 w-5",
  md: "h-8 w-8",
  lg: "h-12 w-12",
};

const Loading = ({
  message = "Loading...",
  size = "md",
  fullScreen = false,
}: LoadingProps) => {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-screen bg-[#F1F5F9]" : "py-8"
      }`}
    >
      {/* Animated Spinner */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <LoaderCircle
          className={`${sizeClasses[size]} text-[#334E70]`}
          strokeWidth={2}
        />
      </motion.div>

      {/* Loading Message */}
      {message && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-sm font-medium text-slate-500"
        >
          {message}
        </motion.p>
      )}
    </div>
  );
};

export default Loading;
