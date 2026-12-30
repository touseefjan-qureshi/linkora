
"use client";
import Avatar from "../common/Avatar";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  MessageCircle,
  Users,
  UsersRound,
  Bell,
  Settings,
  UserRound,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

const navItems = [
  { name: "Chats", icon: MessageCircle },
  { name: "Contacts", icon: Users },
  { name: "Groups", icon: UsersRound },
  { name: "Notifications", icon: Bell },
];

const Sidebar = () => {
  const [activeItem, setActiveItem] = useState("Chats");
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      animate={{ width: collapsed ? 76 : 240 }}
      transition={{ duration: 0.25 }}
      className="relative flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white"
    >
      {/* Logo */}
      <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-5">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#253247] text-white">
             <Image
  src="/linkoralogo.png"
  alt="Linkora"
  width={24}
  height={24}
  className="object-contain"
/>
            </div>

            <span className="text-lg font-bold tracking-tight text-[#253247]">
              Linkora
            </span>
          </motion.div>
        )}

        {collapsed && (
          <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-[#253247] text-white">
            <MessageCircle size={20} />
          </div>
        )}
      </div>

      {/* Collapse Button */}
      <button
        type="button"
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="absolute -right-3 top-[88px] z-10 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:text-[#253247]"
      >
        {collapsed ? (
          <PanelLeftOpen size={15} />
        ) : (
          <PanelLeftClose size={15} />
        )}
      </button>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 px-3 py-6">
        {!collapsed && (
          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            Workspace
          </p>
        )}

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.name;

          return (
            <motion.button
              key={item.name}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveItem(item.name)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-[#253247] text-white shadow-sm"
                  : "text-slate-500 hover:bg-slate-100 hover:text-[#253247]"
              }`}
            >
              <Icon size={20} strokeWidth={1.8} />

              {!collapsed && <span>{item.name}</span>}

              {item.name === "Notifications" && !collapsed && (
                <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] text-white">
                  3
                </span>
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* Bottom Navigation */}
      <div className="space-y-2 border-t border-slate-100 px-3 py-4">

        <button
          type="button"
          onClick={() => setActiveItem("Settings")}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
            activeItem === "Settings"
              ? "bg-[#253247] text-white"
              : "text-slate-500 hover:bg-slate-100 hover:text-[#253247]"
          }`}
        >
         <Link
  href="/settings"
  className="flex items-center gap-3 rounded-xl px-3 py-3 text-slate-600 transition hover:bg-slate-100"
>
  <Settings size={19} />
  <span>Settings</span>
</Link>
         
          
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#334E70] text-xs font-bold text-white">
            JA
            <Avatar
  name="Your Profile"
  initials="JA"
  size="md"
/>
          </div>

          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-800">
                Your Profile
              </p>
              <p className="text-[10px] text-slate-500">
                Available
              </p>
            </div>
          )}

          {!collapsed && (
            <button
              type="button"
              aria-label="Log out"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-white hover:text-red-500"
            >
              <LogOut size={17} />
            </button>
          )}
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
