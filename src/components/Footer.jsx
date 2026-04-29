"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/10 text-white py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold">
            Rajveer<span className="text-blue-500">.dev</span>
          </h2>
          <p className="text-gray-400 mt-2">
            Building AI systems, startups, and future tech products.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 text-2xl">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub className="hover:text-blue-400 transition" />
          </a>

          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="hover:text-blue-400 transition" />
          </a>

          <a href="mailto:your@email.com">
            <Mail className="hover:text-blue-400 transition" />
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-gray-500 mt-8 text-sm">
        © 2026 Rajveer. All rights reserved.
      </div>
    </footer>
  );
}