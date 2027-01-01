
"use client";
import Avatar from "../common/Avatar";
import Link from "next/link";
import { UserRound } from "lucide-react";
import { motion } from "motion/react";
import {
  Phone,
  Video,
  Search,
  MoreVertical,
  ArrowLeft,
} from "lucide-react";

type ChatHeaderProps = {
  user: {
    id: string;
    name: string;
    online: boolean;
    initials: string;
    color: string;
  };
};

const ChatHeader = ({ user }: ChatHeaderProps) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex h-[76px] items-center justify-between border-b border-slate-200 bg-white px-4 md:px-6"
    >
      {/* User Information */}
      <div className="flex min-w-0 items-center gap-3">


        {/* Name and Status */}
      <Link
  href={`/profile/${user.id}`}
  className="flex min-w-0 items-center gap-3 rounded-xl transition hover:opacity-80"
>
  <Avatar
    name={user.name}
    initials={user.initials}
    color={user.color}
    size="lg"
    online={user.online}
    showStatus
  />

  
</Link>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-1 sm:gap-2">

        {[
          { icon: Search, label: "Search messages" },
          { icon: Phone, label: "Voice call" },
          { icon: Video, label: "Video call" },
          { icon: MoreVertical, label: "More options" },
        ].map(({ icon: Icon, label }) => (
          <motion.button
          
            key={label}
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.15 }}
            aria-label={label}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#253247]"
          >
            
            <Icon size={20} strokeWidth={1.8} />
          </motion.button>
        ))}
      </div>
    </motion.header>
  );
};

export default ChatHeader;
