"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-white/25 backdrop-blur-sm border-t border-zinc-200/60 text-zinc-900 pt-16 sm:pt-20 px-6 sm:px-14 overflow-hidden select-none">
      <div className="max-w-6xl mx-auto">
        {/* Top 3-column grid matching site theme */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pb-14 border-b border-zinc-200/70">
          {/* Column 1: Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-zinc-800">
              <li>
                <Link href="#about" className="hover:text-zinc-950 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#projects" className="hover:text-zinc-950 transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="#exploring" className="hover:text-zinc-950 transition-colors">
                  Exploring
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-zinc-950 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Socials */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">
              Socials
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-zinc-800">
              <li>
                <a
                  href="https://github.com/rajveersinh-jadeja"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-950 transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/tajveersinh-jadeja"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-950 transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="mailto:rajveersinh9773@gmail.com"
                  className="hover:text-zinc-950 transition-colors"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">
              Connect
            </h3>
            <p className="text-sm text-zinc-700 leading-relaxed max-w-xs mb-4">
              Always open to building ambitious web apps, AI workflows, and creative digital products.
            </p>
            <a
              href="mailto:rajveersinh9773@gmail.com"
              className="text-sm font-semibold text-zinc-900 hover:text-zinc-600 transition-colors"
            >
              rajveersinh9773@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Massive bottom wordmark with blur reveal */}
      <div className="w-full pt-8 sm:pt-12 pb-2 px-2 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, filter: "blur(18px)", y: 24 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-[14vw] leading-[0.88] font-bold tracking-[-0.055em] text-black whitespace-nowrap text-center"
        >
          Rajveersinh
        </motion.div>
      </div>
    </footer>
  );
}
