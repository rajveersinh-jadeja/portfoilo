"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="min-h-screen flex flex-col justify-center py-20 sm:py-28 px-4 sm:px-12 bg-transparent">
      <div className="max-w-6xl mx-auto w-full space-y-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="font-serif italic text-zinc-500 text-base sm:text-lg block mb-1">
            behind the code
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-950">
            Our story
          </h2>
        </motion.div>

        {/* Narrative & Polaroid Photo Cards */}
        <div className="grid md:grid-cols-12 gap-6 items-stretch pt-4">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5 bg-[#f7f7f8] border border-zinc-200/80 rounded-[2.5rem] p-8 sm:p-12 flex flex-col justify-center"
          >
            <p className="text-zinc-700 text-base sm:text-lg leading-relaxed mb-6 font-normal">
              Writing code and shaping interactive systems started with a passion for building ambitious tech products. From clean frontend interfaces to deep system code in C++ and AI integrations, I love bringing ideas from concept to reality.
            </p>
            <p className="text-zinc-500 text-sm sm:text-base leading-relaxed">
              Based in India, I design and build modern software, full stack web apps, and automated AI pipelines with emphasis on performance, tactile interactions, and pristine minimalism.
            </p>
          </motion.div>

          {/* Right Polaroid Photo Cards */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="md:col-span-7 bg-[#f7f7f8] border border-zinc-200/80 rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden min-h-[360px] flex items-center justify-center gap-6"
          >
            {/* Polaroid 1 */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: -3 }}
              className="bg-white p-3.5 pb-8 rounded-xl shadow-xl border border-zinc-200/80 rotate-[-5deg] max-w-[210px] w-full transition-transform cursor-pointer"
            >
              <div className="relative aspect-square w-full rounded bg-zinc-100 overflow-hidden mb-3">
                <Image
                  src="/profile.jpg"
                  alt="Rajveersinh"
                  fill
                  sizes="210px"
                  className="object-cover"
                />
              </div>
              <div className="font-serif italic text-xs text-center text-zinc-700">
                building every day
              </div>
            </motion.div>

            {/* Polaroid 2 */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: 4 }}
              className="bg-white p-3.5 pb-8 rounded-xl shadow-xl border border-zinc-200/80 rotate-[6deg] max-w-[210px] w-full transition-transform cursor-pointer hidden sm:block"
            >
              <div className="relative aspect-square w-full rounded bg-zinc-100 overflow-hidden mb-3">
                <Image
                  src="/project1.png"
                  alt="Dev journey"
                  fill
                  sizes="210px"
                  className="object-cover"
                />
              </div>
              <div className="font-serif italic text-xs text-center text-zinc-700">
                code & coffee
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Tech Stack & Focus Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-[#f7f7f8] border border-zinc-200/80 rounded-[2rem] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Core Stack
          </span>
          <div className="flex flex-wrap gap-2">
            {[
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind CSS",
              "Node.js",
              "Python",
              "C++",
              "MongoDB",
              "GenAI APIs",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-full bg-white border border-zinc-200/70 text-xs font-medium text-zinc-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
