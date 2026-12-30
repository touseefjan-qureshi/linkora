
"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle } from "lucide-react";

type Message = {
  id: number;
  text: string;
  time: string;
  sender: string;
};

type MessageListProps = {
  messages: Message[];
};

const MessageList = ({ messages }: MessageListProps) => {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Automatically scroll to the latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#F1F5F9] px-4 py-6 md:px-8">

      {/* Empty State */}
      {messages.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#334E70] shadow-sm">
            <MessageCircle size={30} />
          </div>

          <h3 className="text-sm font-semibold text-slate-700">
            No messages yet
          </h3>

          <p className="mt-2 max-w-xs text-xs text-slate-500">
            Start a conversation by sending your first message.
          </p>
        </div>
      ) : (
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">

          {/* Messages */}
          <AnimatePresence initial={false}>
            {messages.map((message) => {
              const isMine = message.sender === "me";

              return (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className={`flex w-full ${
                    isMine ? "justify-end" : "justify-start"
                  }`}
                >
                  {/* Message Bubble */}
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm sm:max-w-[70%] ${
                      isMine
                        ? "rounded-br-sm bg-[#334E70] text-white"
                        : "rounded-bl-sm border border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    <p className="break-words text-sm leading-relaxed">
                      {message.text}
                    </p>

                    {/* Message Time */}
                    <div
                      className={`mt-2 text-right text-[10px] ${
                        isMine ? "text-slate-300" : "text-slate-400"
                      }`}
                    >
                      {message.time}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Scroll Target */}
          <div ref={bottomRef} />
        </div>
      )}
    </section>
  );
};

export default MessageList;
