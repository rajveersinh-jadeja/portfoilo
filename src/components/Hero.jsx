"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen py-20 flex flex-col items-center justify-center px-6 bg-black text-white text-center">
      
      {/* Big Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="mb-10"
      >
        <div className="relative w-92 h-72 md:w-[750px] md:h-[450px] xl:w-[1000px] xl:h-[550px] mt-20">
          <Image
            src="/profile.jpg"
            alt="Rajveer Profile"
            fill
            priority
            className="rounded-full object-cover border-4 border-blue-500 shadow-2xl"
          />
        </div>
      </motion.div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <p className="text-blue-400 font-semibold mb-3 text-lg">
          Full Stack Developer | AI Product Engineer
        </p>

        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Hi, I&apos;m Rajveer
        </h1>

        <p className="text-gray-400 text-lg md:text-xl mb-8 leading-relaxed">
          I build modern web apps, AI systems, and ambitious future-focused
          products in space tech, startups, and GenAI.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Link href="#projects">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              View Projects
            </Button>
          </Link>

          <Link href="#contact">
            <Button
              variant="outline"
              size="lg"
              className="border-white   text-black"
            >
              Contact Me
            </Button>
          </Link>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 text-2xl text-gray-300">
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
      </motion.div>
    </section>
  );
}
