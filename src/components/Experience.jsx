"use client";

import { motion } from "framer-motion";

const milestones = [
  {
    period: "2025 — Present",
    role: "Full Stack & AI Product Engineer",
    context: "Independent & Open Source",
    summary:
      "Architecting interactive web applications, AI-powered media tools (Veyra-NRVideo), and modern SaaS interfaces with TypeScript, Next.js, and C++.",
  },
  {
    period: "2024 — 2025",
    role: "Frontend & UI Systems Developer",
    context: "Product Builds & Experiments",
    summary:
      "Shipped 20+ repositories including Travel App, Nimsdai 14 Peaks, and LeavePro—focusing on responsive design systems, motion choreography, and clean state architecture.",
  },
  {
    period: "2023 — 2024",
    role: "Core Software Foundations",
    context: "Systems, Web & Algorithms",
    summary:
      "Built strong fundamentals across C/C++, JavaScript, Python, and backend APIs, laying the groundwork for high-performance full stack engineering.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 px-4 sm:px-12 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <span className="font-serif italic text-zinc-500 text-base sm:text-lg block mb-1">
            journey & milestones
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950">
            Experience
          </h2>
        </motion.div>

        <div className="space-y-4">
          {milestones.map((item, idx) => (
            <motion.div
              key={item.period}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#f7f7f8] border border-zinc-200/80 rounded-[2rem] p-6 sm:p-8 grid md:grid-cols-12 gap-4 md:gap-8 items-start hover:border-zinc-300 transition-colors"
            >
              <div className="md:col-span-3">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  {item.period}
                </span>
                <p className="text-xs text-zinc-400 mt-1">{item.context}</p>
              </div>

              <div className="md:col-span-9">
                <h3 className="text-lg sm:text-xl font-bold text-zinc-950 tracking-tight mb-2">
                  {item.role}
                </h3>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
