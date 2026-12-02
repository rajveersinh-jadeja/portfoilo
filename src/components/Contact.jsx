"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center py-24 sm:py-36 px-4 sm:px-12 bg-transparent text-center"
    >
      <div className="max-w-4xl mx-auto w-full flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="font-serif italic text-base sm:text-xl text-[var(--fg-muted)] mb-6"
        >
          Tap this &apos;tiny&apos; button to highlight your product =)
        </motion.p>

        {/* Giant Tactile 3D Connect Button */}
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
          <div
            style={{ background: "var(--connect-base-bg)" }}
            className="absolute inset-0 rounded-[3rem] sm:rounded-[3.5rem] translate-y-3 sm:translate-y-4 shadow-xl"
          />

          {/* Top Pill Surface */}
          <div
            style={{
              background: "var(--connect-top-bg)",
              color: "var(--connect-top-fg)",
              borderColor: "var(--connect-top-border)",
            }}
            className="relative px-14 sm:px-24 py-8 sm:py-12 rounded-[3rem] sm:rounded-[3.5rem] font-bold text-3xl sm:text-6xl md:text-7xl tracking-tight border-2 shadow-[0_15px_30px_rgba(0,0,0,0.32)] transition-transform group-hover:-translate-y-1 group-active:translate-y-2"
          >
            Connect
          </div>
        </motion.a>

        {/* Bottom Floating Capsule Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            background: "var(--surface-card)",
            borderColor: "var(--surface-card-border)",
          }}
          className="mt-20 w-full max-w-2xl backdrop-blur-md border rounded-full px-6 py-3 flex items-center justify-between shadow-lg"
        >
          <a
            href="mailto:rajveersinh9773@gmail.com"
            className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--fg)] opacity-90 hover:opacity-100 transition-opacity"
          >
            <Send size={15} className="text-[var(--fg-muted)]" />
            <span>rajveersinh9773@gmail.com</span>
          </a>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/rajveersinh-jadeja"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              style={{
                background: "var(--btn-primary-bg)",
                color: "var(--btn-primary-fg)",
              }}
              className="w-8 h-8 rounded-xl flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
            >
              <FaGithub size={16} />
            </a>

            <a
              href="https://www.linkedin.com/in/rajveer-sinh-a4433b386/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              style={{ background: "var(--accent)", color: "#ffffff" }}
              className="w-8 h-8 rounded-xl flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
            >
              <FaLinkedin size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
