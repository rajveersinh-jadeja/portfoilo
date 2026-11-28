"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const explorations = [
  {
    number: "01",
    topic: "AI Agents & LLM Workflows",
    detail:
      "Experimenting with tool-calling pipelines, multi-step reasoning, and practical automation interfaces.",
    tag: "GenAI",
  },
  {
    number: "02",
    topic: "WebGL & Creative Shaders",
    detail:
      "Building interactive GLSL fragment shaders, fluid cursor distortions, and hardware-accelerated visuals.",
    tag: "Graphics",
  },
  {
    number: "03",
    topic: "Systems & Native Performance",
    detail:
      "Diving deeper into C++, DirectX capture pipelines, and low-latency video processing.",
    tag: "Systems",
  },
];

export default function Exploring() {
  return (
    <section
      id="exploring"
      className="min-h-screen flex flex-col justify-center py-20 sm:py-28 px-4 sm:px-12 bg-transparent"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <span className="font-serif italic text-zinc-500 text-base sm:text-lg block mb-1">
            always curious
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950">
            Currently Exploring
          </h2>
        </motion.div>

        <div className="space-y-4">
          {explorations.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-[#f7f7f8] border border-zinc-200/80 rounded-[2rem] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-zinc-300 transition-all"
            >
              <div className="flex items-start gap-5">
                <span className="text-xs font-mono text-zinc-400 pt-1.5">
                  {item.number}
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-zinc-950 tracking-tight mb-1.5">
                    {item.topic}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed max-w-2xl">
                    {item.detail}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-center">
                <span className="px-3 py-1 rounded-full bg-white border border-zinc-200/70 text-xs font-medium text-zinc-700">
                  {item.tag}
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
