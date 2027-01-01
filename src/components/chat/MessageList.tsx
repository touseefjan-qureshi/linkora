
"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle } from "lucide-react";

type Message = {
  _id: string;
  content: string;
  createdAt: string;
  sender: {
    _id: string;
    firstName: string;
    lastName: string;
  };
};

type MessageListProps = {
  messages: Message[];
  currentUserId: string;
};

const MessageList = ({
  messages,
  currentUserId,
}: MessageListProps) => {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#F1F5F9] px-4 py-6 md:px-8">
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
          <AnimatePresence initial={false}>
            {messages.map((message) => {
              const isMine = message.sender._id === currentUserId;

              return (
                <motion.div
                  key={message._id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className={`flex w-full ${
                    isMine ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm sm:max-w-[70%] ${
                      isMine
                        ? "rounded-br-sm bg-[#334E70] text-white"
                        : "rounded-bl-sm border border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    {!isMine && (
                      <p className="mb-1 text-xs font-semibold text-[#334E70]">
                        {message.sender.firstName}{" "}
                        {message.sender.lastName}
                      </p>
                    )}

                    <p className="break-words text-sm leading-relaxed">
                      {message.content}
                    </p>

                    <div
                      className={`mt-2 text-right text-[10px] ${
                        isMine ? "text-slate-300" : "text-slate-400"
                      }`}
                    >
                      {formatTime(message.createdAt)}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          <div ref={bottomRef} />
        </div>
      )}
    </section>
  );
};

export default MessageList;
