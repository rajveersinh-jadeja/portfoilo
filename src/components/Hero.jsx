"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[96vh] flex flex-col justify-between px-6 sm:px-14 pt-28 pb-8 overflow-hidden select-none bg-transparent">
      {/* Intro Subtitle in top-left with smooth slide & fade entrance */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-md mt-4 sm:mt-10 z-10"
      >
        <p className="text-xl sm:text-2xl font-normal text-zinc-700 leading-snug tracking-tight">
          Howdy! Meet your trusted developer partner, crafting strong brands & high-performance apps for SaaS, AI and Web.
        </p>
      </motion.div>

      {/* Massive Name Headline with smooth upward clip & fade reveal */}
      <div className="relative w-full mt-auto pt-16 pb-2 overflow-hidden">
        <motion.h1
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 1.1,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.35,
          }}
          className="text-[14.5vw] sm:text-[14vw] leading-[0.85] font-bold tracking-[-0.055em] text-black whitespace-nowrap select-none drop-shadow-sm"
        >
          Rajveersinh
        </motion.h1>
      </div>
    </section>
  );
}
