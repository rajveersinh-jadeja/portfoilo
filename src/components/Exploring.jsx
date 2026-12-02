"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const explorations = [
  {
    number: "01",
    topic: "PHP & Backend Development",
    detail:
      "Building reliable server-side APIs, database-driven web applications, and clean MVC architectures.",
    tag: "PHP",
  },
  {
    number: "02",
    topic: "AI Integration & Automation",
    detail:
      "Integrating LLMs, smart workflows, and practical AI assistants into modern web products.",
    tag: "AI",
  },
  {
    number: "03",
    topic: "WebGL & Creative Shaders",
    detail:
      "Building interactive GLSL fragment shaders, fluid cursor distortions, and hardware-accelerated visuals.",
    tag: "WebGL",
  },
];

export default function Exploring() {
  return (
    <section
      id="exploring"
      className="min-h-screen flex flex-col justify-center py-28 sm:py-40 px-4 sm:px-16 lg:px-20 bg-transparent"
    >
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <span className="font-serif italic text-[var(--fg-muted)] text-base sm:text-lg block mb-1">
            always curious
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-[var(--fg)]">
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
              style={{
                background: "var(--surface-card)",
                borderColor: "var(--surface-card-border)",
              }}
              className="group backdrop-blur-md border rounded-[2rem] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[var(--surface-card-hover)] transition-all"
            >
              <div className="flex items-start gap-5">
                <span
                  className="text-xs font-mono pt-1.5"
                  style={{ color: "var(--accent)" }}
                >
                  {item.number}
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--fg)] tracking-tight mb-1.5">
                    {item.topic}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed max-w-2xl">
                    {item.detail}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-center">
                <span
                  style={{
                    background: "var(--tag-bg)",
                    borderColor: "var(--tag-border)",
                    color: "var(--tag-fg)",
                  }}
                  className="px-3 py-1 rounded-full border text-xs font-medium"
                >
                  {item.tag}
                </span>
                <ArrowUpRight
                  size={16}
                  className="text-[var(--fg-muted)] group-hover:text-[var(--fg)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
