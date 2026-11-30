"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  const [activeTab, setActiveTab] = useState("Hey");

  const navItems = [
    { name: "Hey", href: "#" },
    { name: "Our story", href: "#about" },
    { name: "Work", href: "#projects" },
    { name: "Exploring", href: "#exploring" },
    { name: "Inquiries", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 220;
      const sections = [
        { id: "contact", name: "Inquiries" },
        { id: "exploring", name: "Exploring" },
        { id: "projects", name: "Work" },
        { id: "about", name: "Our story" },
      ];

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveTab(section.name);
          return;
        }
      }
      setActiveTab("Hey");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <nav
        aria-label="Main Navigation"
        className="pointer-events-auto bg-[#0a0e17]/95 backdrop-blur-md text-white border-b border-x border-white/10 rounded-b-2xl shadow-[0_12px_36px_rgba(0,0,0,0.5)] px-2 sm:px-4 py-1.5 sm:py-2 flex items-center gap-1 sm:gap-2 select-none"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setActiveTab(item.name)}
              className={`relative px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium tracking-tight transition-colors duration-200 ${
                isActive ? "text-white" : "text-zinc-300 hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="navActivePill"
                  className="absolute inset-0 rounded-full bg-[#1b2638]/90 border border-white/20 shadow-sm"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              <span className="relative z-10">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
