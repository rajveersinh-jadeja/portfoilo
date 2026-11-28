"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen flex flex-col justify-center py-24 sm:py-36 px-4 sm:px-12 bg-transparent text-center">
      <div className="max-w-4xl mx-auto w-full flex flex-col items-center">
        {/* Playful script kicker exactly like video: "Tap this 'tiny' button to highlight your product =)" */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="font-serif italic text-base sm:text-xl text-zinc-600 mb-6"
        >
          Tap this &apos;tiny&apos; button to highlight your product =)
        </motion.p>

        {/* Giant Tactile 3D Connect Button matching the video */}
        <motion.a
          href="mailto:rajveersinh9773@gmail.com"
          data-cursor="Send Email"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="relative inline-block group cursor-pointer focus:outline-none"
        >
          {/* 3D Base Layer / Depth shadow */}
          <div className="absolute inset-0 rounded-[3rem] sm:rounded-[3.5rem] bg-[#c4c4c7] translate-y-3 sm:translate-y-4 shadow-xl" />

          {/* Top Pill Surface */}
          <div className="relative px-14 sm:px-24 py-8 sm:py-12 rounded-[3rem] sm:rounded-[3.5rem] bg-[#1e1e20] text-white font-bold text-3xl sm:text-6xl md:text-7xl tracking-tight border-2 border-zinc-700/60 shadow-[0_15px_30px_rgba(0,0,0,0.35)] transition-transform group-hover:-translate-y-1 group-active:translate-y-2">
            Connect
          </div>
        </motion.a>

        {/* Bottom Floating Capsule Toolbar matching video exactly */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-20 w-full max-w-2xl bg-white/90 backdrop-blur-md border border-zinc-200/80 rounded-full px-6 py-3 flex items-center justify-between shadow-lg"
        >
          {/* Direct Email with paper plane */}
          <a
            href="mailto:rajveersinh9773@gmail.com"
            className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-zinc-800 hover:text-black transition-colors"
          >
            <Send size={15} className="text-zinc-500" />
            <span>rajveersinh9773@gmail.com</span>
          </a>

          {/* Social Badges matching the colorful square app icons in video */}
          <div className="flex items-center gap-2">
            {/* GitHub */}
            <a
              href="https://github.com/rajveersinh-jadeja"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-8 h-8 rounded-xl bg-black text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
            >
              <FaGithub size={16} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/tajveersinh-jadeja"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-xl bg-[#0077b5] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
            >
              <FaLinkedin size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
