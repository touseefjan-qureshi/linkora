
"use client";

import { motion } from "motion/react";

type AvatarProps = {
  name: string;
  initials?: string;
  image?: string;
  color?: string;
  size?: "sm" | "md" | "lg" | "xl";
  online?: boolean;
  showStatus?: boolean;
};

const sizeClasses = {
  sm: "h-8 w-8 text-[10px]",
  md: "h-10 w-10 text-xs",
  lg: "h-12 w-12 text-sm",
  xl: "h-16 w-16 text-lg",
};

const Avatar = ({
  name,
  initials,
  image,
  color = "bg-[#334E70] text-white",
  size = "md",
  online = false,
  showStatus = false,
}: AvatarProps) => {

  const getInitials = (value: string) => {
    return value
      .trim()
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="relative inline-flex shrink-0"
    >
      {/* Avatar Image or Initials */}
      {image ? (
        <img
          src={image}
          alt={`${name}'s profile`}
          className={`${sizeClasses[size]} rounded-full object-cover`}
        />
      ) : (
        <div
          className={`${sizeClasses[size]} ${color} flex items-center justify-center rounded-full font-bold`}
        >
          {initials || getInitials(name)}
        </div>
      )}

      {/* Online Status */}
      {showStatus && (
        <span
          className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${
            online ? "bg-emerald-500" : "bg-slate-400"
          }`}
        />
      )}
    </motion.div>
  );
};

export default Avatar;
