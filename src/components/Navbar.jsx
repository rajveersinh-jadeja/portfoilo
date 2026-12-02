"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

export default function Navbar() {
  const [activeTab, setActiveTab] = useState("How I build");
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  const navItems = [
    { name: "How I build", href: "#how-i-build" },
    { name: "Work", href: "#projects" },
    { name: "Exploring", href: "#exploring" },
    { name: "Inquiries", href: "#contact" },
  ];

  useEffect(() => {
    setMounted(true);
    const root = document.documentElement;
    const currentDark =
      root.classList.contains("dark") ||
      root.getAttribute("data-theme") === "dark";
    setIsDark(currentDark);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 220;
      const sections = [
        { id: "contact", name: "Inquiries" },
        { id: "exploring", name: "Exploring" },
        { id: "projects", name: "Work" },
      ];

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveTab(section.name);
          return;
        }
      }
      setActiveTab("How I build");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    const root = document.documentElement;
    root.classList.toggle("dark", nextDark);
    root.setAttribute("data-theme", nextDark ? "dark" : "light");
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {}
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-2 pointer-events-none">
      <nav
        aria-label="Main Navigation"
        style={{
          background: "var(--nav-bg)",
          borderColor: "var(--nav-border)",
          color: "var(--nav-fg)",
          boxShadow: "0 12px 36px var(--nav-shadow)",
        }}
        className="pointer-events-auto max-w-full backdrop-blur-md border-b border-x rounded-b-2xl px-2 sm:px-3 py-1.5 sm:py-2 flex items-center gap-0.5 sm:gap-1.5 select-none"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={(e) => {
                setActiveTab(item.name);
                if (window.__lenis) {
                  e.preventDefault();
                  window.__lenis.scrollTo(item.href);
                }
              }}
              style={{
                color: isActive ? "var(--nav-fg)" : "var(--nav-muted)",
              }}
              className="relative px-2 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-sm font-medium tracking-tight whitespace-nowrap transition-colors duration-200 hover:opacity-100"
            >
              {isActive && (
                <motion.span
                  layoutId="navActivePill"
                  style={{
                    background: "var(--nav-pill-bg)",
                    borderColor: "var(--nav-pill-border)",
                  }}
                  className="absolute inset-0 rounded-full border shadow-sm"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              <span className="relative z-10">{item.name}</span>
            </Link>
          );
        })}

        <Link
          href="#contact"
          onClick={(e) => {
            setActiveTab("Inquiries");
            if (window.__lenis) {
              e.preventDefault();
              window.__lenis.scrollTo("#contact");
            }
          }}
          style={{
            background: "var(--nav-cta-bg)",
            color: "var(--nav-cta-fg)",
          }}
          className="ml-0.5 sm:ml-1 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-sm font-semibold whitespace-nowrap transition-all hover:scale-[1.02] active:scale-95 shadow-xs"
        >
          Hire me
        </Link>

        <span
          className="h-4 w-px mx-0.5 sm:mx-1 shrink-0"
          style={{ background: "var(--nav-pill-border)" }}
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          style={{ color: "var(--nav-muted)" }}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full shrink-0 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mounted ? (
            isDark ? <Sun size={15} /> : <Moon size={15} />
          ) : (
            <Moon size={15} />
          )}
        </button>
      </nav>
    </header>
  );
}
