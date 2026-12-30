
"use client";
import Avatar from "../common/Avatar";

import { motion } from "motion/react";

type ChatItemProps = {
  user: {
    id: number;
    name: string;
    message: string;
    time: string;
    unread: number;
    online: boolean;
    initials: string;
    color: string;
  };
  selected: boolean;
  onSelect: () => void;
};

const ChatItem = ({
  user,
  selected,
  onSelect,
}: ChatItemProps) => {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      className={`mb-1 flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
        selected
          ? "bg-slate-100"
          : "hover:bg-slate-50"
      }`}
    >
      {/* Avatar */}
      <Avatar
  name={user.name}
  initials={user.initials}
  color={user.color}
  online={user.online}
  showStatus
  size="lg"
/>

      {/* User Information */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-sm font-semibold text-slate-800">
            {user.name}
          </h3>

          <span className="shrink-0 text-[10px] text-slate-400">
            {user.time}
          </span>
        </div>

        <div className="mt-1 flex items-center justify-between gap-2">
          <p className="truncate text-xs text-slate-500">
            {user.message}
          </p>

          {user.unread > 0 && (
            <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-[#334E70] px-1 text-[10px] text-white">
              {user.unread}
            </span>
          )}
        </div>
      </div>
    </motion.button>
  );
};

export default ChatItem;
