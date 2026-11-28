"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Layers } from "lucide-react";

const capabilities = [
  {
    icon: Code2,
    title: "Full Stack Engineering",
    description:
      "Building fast, scalable web applications with TypeScript, React, Next.js, and Node.js.",
    tags: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
  },
  {
    icon: Cpu,
    title: "AI & Automation",
    description:
      "Integrating LLMs, smart workflows, and real-time data pipelines into practical products.",
    tags: ["OpenAI API", "Python", "C++", "Workflows"],
  },
  {
    icon: Layers,
    title: "Product & UI Craft",
    description:
      "Designing minimal, tactile interfaces with smooth motion choreography and clean architecture.",
    tags: ["Framer Motion", "Shadcn UI", "WebGL", "Design Systems"],
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="min-h-screen flex flex-col justify-center py-20 sm:py-28 px-4 sm:px-12 bg-transparent">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="font-serif italic text-zinc-500 text-base sm:text-lg block mb-1">
            what I bring to the table
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950">
            Capabilities & Stack
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {capabilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#f7f7f8] border border-zinc-200/80 rounded-[2rem] p-8 flex flex-col justify-between hover:border-zinc-300 transition-colors"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-black text-white flex items-center justify-center mb-6">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-950 tracking-tight mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-200/60">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-medium rounded-full bg-white border border-zinc-200/70 text-zinc-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
