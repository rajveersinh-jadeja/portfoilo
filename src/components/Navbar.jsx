"use client";

import { useState } from "react";
import Link from "next/link";
import { Sun } from "lucide-react";

export default function Navbar() {
  const [activeTab, setActiveTab] = useState("Hey");

  const navItems = [
    { name: "Hey", href: "#" },
    { name: "Work", href: "#projects" },
    { name: "Story", href: "#about" },
    { name: "Chat", href: "#contact" },
  ];

  return (
    <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav className="pointer-events-auto bg-black text-white/80 rounded-full px-2 py-1.5 flex items-center gap-1 shadow-2xl text-xs sm:text-sm font-medium border border-white/10 backdrop-blur-md">
        {/* Sun Icon */}
        <div className="pl-2 pr-1 text-blue-400 flex items-center justify-center">
          <Sun size={15} className="animate-[spin_10s_linear_infinite]" />
        </div>

        {/* Navigation Items */}
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setActiveTab(item.name)}
              className={`px-3 sm:px-3.5 py-1 rounded-full transition-all duration-200 ${
                isActive
                  ? "bg-blue-500/25 text-blue-400 font-semibold shadow-inner"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
