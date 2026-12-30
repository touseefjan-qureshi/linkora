
"use client";

import { useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import {
  Send,
  Paperclip,
  Smile,
} from "lucide-react";

type MessageInputProps = {
  onSend: (text: string) => void;
};

const MessageInput = ({ onSend }: MessageInputProps) => {
  const [message, setMessage] = useState("");

  // Send message
  const handleSend = () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    onSend(trimmedMessage);
    setMessage("");
  };

  // Handle Enter and Shift + Enter
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-slate-200 bg-white px-4 py-4 md:px-6">

      <div className="mx-auto flex max-w-4xl items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 shadow-sm transition focus-within:border-[#334E70]">

        {/* Attachment Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          aria-label="Attach file"
          className="shrink-0 rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-200 hover:text-[#253247]"
        >
          <Paperclip size={20} />
        </motion.button>

        {/* Message Textarea */}
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
          rows={1}
          className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />

        {/* Emoji Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          aria-label="Choose emoji"
          className="shrink-0 rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-200 hover:text-[#253247]"
        >
          <Smile size={20} />
        </motion.button>

        {/* Send Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleSend}
          disabled={!message.trim()}
          aria-label="Send message"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#334E70] text-white transition hover:bg-[#253247] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Send size={18} />
        </motion.button>

      </div>

      {/* Keyboard Hint */}
      <p className="mt-2 text-center text-[10px] text-slate-400">
        Press Enter to send · Shift + Enter for a new line
      </p>

    </div>
  );
};

export default MessageInput;
