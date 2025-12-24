"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocalCoach } from "@/features/chat/useLocalCoach";

const bubbleVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
};

export function CoachChat() {
  const { messages, sendMessage, reset } = useLocalCoach();
  const [input, setInput] = useState("");

  return (
    <div className="card relative flex h-full flex-col overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-peach-100/80 to-transparent" />
      <div className="relative flex items-center justify-between border-b border-peach-100 px-6 py-5">
        <div>
          <p className="text-sm uppercase tracking-wide text-teal-500">AI reassurance</p>
          <h3 className="text-xl font-semibold text-slate-900">Gentle coach chat</h3>
        </div>
        <button
          onClick={reset}
          className="rounded-full border border-peach-200 px-3 py-1 text-sm text-peach-700 transition hover:bg-peach-50"
        >
          Reset chat
        </button>
      </div>
      <div className="relative flex-1 space-y-4 overflow-y-auto px-6 py-6">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              variants={bubbleVariants}
              initial="initial"
              animate="animate"
              exit="initial"
              className={`max-w-[85%] rounded-3xl px-5 py-4 text-sm leading-relaxed shadow-sm ${
                message.role === "coach"
                  ? "self-start bg-gradient-to-br from-white via-peach-50/70 to-peach-100/60 text-slate-800"
                  : "self-end bg-teal-600 text-white"
              }`}
            >
              {message.content.split("\n\n").map((block, index) => (
                <p key={`${message.id}-${index}`} className={index > 0 ? "mt-3" : undefined}>
                  {block}
                </p>
              ))}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <form
        className="border-t border-peach-100 bg-peach-50/60 px-6 py-4"
        onSubmit={(event) => {
          event.preventDefault();
          sendMessage(input);
          setInput("");
        }}
      >
        <div className="flex items-end gap-3">
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Pour it out — what's on your heart?"
            className="h-20 flex-1 resize-none rounded-2xl border border-peach-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-inner focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-100"
          />
          <button
            type="submit"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-500 text-white shadow-glow transition hover:bg-teal-600"
          >
            <span className="sr-only">Send message</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M2.94 2.94a.75.75 0 0 1 .82-.17l13.5 5.5a.75.75 0 0 1 0 1.38l-13.5 5.5a.75.75 0 0 1-1.03-.82l1.12-4.49a.75.75 0 0 1 .5-.54l5.13-1.21-5.13-1.21a.75.75 0 0 1-.5-.54l-1.12-4.49a.75.75 0 0 1 .21-.71Z" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
