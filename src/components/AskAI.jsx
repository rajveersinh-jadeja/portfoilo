"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send } from "lucide-react";

const quickPrompts = [
  "Who is Rajveersinh?",
  "What are his top projects?",
  "What tech stack does he use?",
  "How can I contact him?",
];

function getReply(input) {
  const q = input.toLowerCase();
  if (q.includes("who") || q.includes("about") || q.includes("rajveer")) {
    return "Rajveersinh Jadeja is a developer based in Gujarat, India, focused on full stack web apps, AI workflows, and creative WebGL/C++ projects. He has shipped 20+ repositories on GitHub (rajveersinh-jadeja).";
  }
  if (q.includes("project") || q.includes("work") || q.includes("github")) {
    return "His top completed projects on GitHub (rajveersinh-jadeja) are Travel App & Live Map, Nimsdai 14 Peaks Experience, and LeavePro Corporate Suite.";
  }
  if (q.includes("stack") || q.includes("tech") || q.includes("skill")) {
    return "He works with Next.js, React, TypeScript, Tailwind CSS, Node.js, Python, C++, MongoDB, WebGL shaders, and GenAI APIs.";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire")) {
    return "You can reach him directly at rajveersinh9773@gmail.com or via GitHub at github.com/rajveersinh-jadeja.";
  }
  if (q.includes("ai") || q.includes("explor")) {
    return "He is currently exploring AI Agents & LLM workflows, WebGL creative shaders, and high-performance C++ / DirectX systems.";
  }
  return "Rajveersinh Jadeja is a developer from Gujarat, India building modern web apps, shaders, and AI workflows. Ask about his background, projects, stack, or contact info!";
}

export default function AskAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hi! Ask me anything about Rajveersinh's projects, tech stack, or how to connect.",
    },
  ]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "ai", text: reply },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="mb-3 w-80 sm:w-96 bg-white/95 backdrop-blur-md border border-zinc-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-3.5 border-b border-zinc-100 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900">
                <Sparkles size={14} className="text-blue-500" />
                <span>Ask AI about Rajveersinh</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close AI assistant"
                className="text-zinc-400 hover:text-zinc-800 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="p-4 space-y-2.5 max-h-64 overflow-y-auto text-xs">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-2xl leading-relaxed ${
                    m.role === "user"
                      ? "bg-zinc-900 text-white ml-8"
                      : "bg-zinc-100 text-zinc-800 mr-8"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            {/* Quick Prompts */}
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => sendMessage(p)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 border-t border-zinc-100 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 text-xs bg-zinc-50 border border-zinc-200 rounded-full px-3.5 py-2 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-zinc-400"
              />
              <button
                type="submit"
                aria-label="Send"
                className="w-8 h-8 rounded-full bg-zinc-900 text-white flex items-center justify-center hover:bg-zinc-800 transition-colors"
              >
                <Send size={13} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Pill */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="bg-black text-white px-4 py-2.5 rounded-full shadow-lg border border-white/10 flex items-center gap-2 text-xs font-semibold hover:scale-105 active:scale-95 transition-transform"
      >
        <Sparkles size={14} className="text-blue-400" />
        <span>Ask AI</span>
      </button>
    </div>
  );
}
