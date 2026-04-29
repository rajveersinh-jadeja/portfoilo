"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const skills = [
  "Next.js",
  "React",
  "JavaScript",
  "Tailwind CSS",
  "go",
  "C/C++",
  "Python",
  "GenAI APIs",
  "MongoDB",
  "Git/GitHub"
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-black text-white"
    >
      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-6"
        >
          About Me
        </motion.h2>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed"
        >
          I’m building my path as a Full Stack + GenAI developer.
          I love creating modern products, startup ideas, and ambitious
          projects in AI, space tech, and future systems.
        </motion.p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div>
            <h3 className="text-4xl font-bold text-blue-500">10+</h3>
            <p className="text-gray-400">Projects Built</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-blue-500">8+</h3>
            <p className="text-gray-400">Technologies</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-blue-500">∞</h3>
            <p className="text-gray-400">Big Ideas</p>
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap justify-center gap-4 mt-16">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-5 py-2 rounded-full bg-white/10 border border-white/20 hover:bg-blue-500 transition"
            >
              {skill}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}