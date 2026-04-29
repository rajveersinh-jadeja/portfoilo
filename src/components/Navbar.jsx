"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-white">
          Rajveer<span className="text-blue-500">.dev</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="text-gray-300 hover:text-blue-400 transition"
            >
              {link.name}
            </Link>
          ))}

          <Link href="#contact">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Hire Me
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-zinc-900 border-t border-white/10 px-6 py-6 flex flex-col gap-4">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="text-gray-300 hover:text-blue-400 transition"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          <Link href="#contact" onClick={() => setOpen(false)}>
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              Hire Me
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
}