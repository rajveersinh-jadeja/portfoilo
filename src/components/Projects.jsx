"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: "travel-app",
    name: "Travel App & Live Map",
    subtitle: "Interactive world memory pins, explore feed & social discovery",
    description:
      "A completed, feature-rich social travel application built in TypeScript. Features an interactive interactive world map with geolocated memory pins, live explore feeds, photo uploads, place detail sheets, onboarding workflows, and responsive navigation.",
    github: "https://github.com/rajveersinh-jadeja/travel-app",
    live: "https://github.com/rajveersinh-jadeja/travel-app",
    tech: ["TypeScript", "React", "Tailwind CSS", "Lucide", "Vite"],
    features: [
      {
        title: "Live World Map & Memory Pins",
        desc: "Custom interactive map experience with geolocated memory pins, coordinates tracking, and detailed place slide-out sheets.",
      },
      {
        title: "Social Explore Feed & Posts",
        desc: "Comprehensive feed with photo posts, like interactions, user handles, captions, and real-time place recommendations.",
      },
      {
        title: "Modular AppShell & Bottom Navigation",
        desc: "Complete mobile + desktop responsive layout with onboarding modal, tab switching, and instant place search.",
      },
    ],
  },
  {
    id: "nimsdai",
    name: "Nimsdai 14 Peaks Experience",
    subtitle: "High-end expedition parallax storytelling & bento showcase",
    description:
      "An editorial-grade web experience inspired by extreme mountaineering. Features custom multi-layer parallax scenes, smooth scroll choreography, modular dark-mode navigation, feature bento grids, and a signature Ridgeline Dither footer.",
    github: "https://github.com/rajveersinh-jadeja/nimsdai",
    live: "https://github.com/rajveersinh-jadeja/nimsdai",
    tech: ["TypeScript", "React", "Framer Motion", "Tailwind CSS", "Shadcn"],
    features: [
      {
        title: "Multi-layer Parallax Choreography",
        desc: "Smooth scroll-driven mountain depth effects, layered typography, and atmospheric canvas aesthetics.",
      },
      {
        title: "Feature Bento Showcase",
        desc: "High-density editorial grid with custom card interactions, stats badges, and responsive typography.",
      },
      {
        title: "Modular Component Architecture",
        desc: "Crafted with custom Shadcn UI primitives, Tailwind design tokens, and optimized asset pipelines.",
      },
    ],
  },
  {
    id: "leavepro",
    name: "LeavePro Corporate Suite",
    subtitle: "Enterprise employee leave tracking, calendar & approvals",
    description:
      "A complete enterprise employee management and leave administration platform. Includes dual-role switching (Manager vs Employee), approval queues, balance calculations, interactive team leave calendar, and toast notifications.",
    github: "https://github.com/rajveersinh-jadeja/LeavePro",
    live: "https://github.com/rajveersinh-jadeja/LeavePro",
    tech: ["TypeScript", "React", "Tailwind CSS", "Vite", "Lucide"],
    features: [
      {
        title: "Interactive Leave Calendar & Schedules",
        desc: "Visual team availability grid with department filters, holiday notices, and real-time conflict checking.",
      },
      {
        title: "Role Hierarchy & Approval Workflow",
        desc: "Instant role switching between Employee and Manager with dedicated request triage and status changes.",
      },
      {
        title: "Analytical Dashboard & Balances",
        desc: "Visual leave entitlement counters, historical leave logs, and clean tabular request overviews.",
      },
    ],
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);

  const current = projects[activeProject];

  return (
    <section id="projects" className="min-h-screen flex flex-col justify-center py-20 sm:py-28 px-4 sm:px-12 bg-transparent">
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Heading matching video typography */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="font-serif italic text-zinc-500 text-base sm:text-lg block mb-1">
            from 2024 &apos;til today
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-950">
            My latest work
          </h2>
        </motion.div>

        {/* Project Selector Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => {
                setActiveProject(idx);
                setActiveFeature(0);
              }}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeProject === idx
                  ? "bg-black text-white shadow-md scale-105"
                  : "bg-white/80 text-zinc-700 hover:bg-white border border-zinc-200/60"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* Main Daniel Sun Style Project Card */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-[#f7f7f8] border border-zinc-200/90 rounded-[2.5rem] p-6 sm:p-12 shadow-sm relative overflow-hidden"
        >
          {/* Top Card Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-zinc-200/70">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-black flex items-center justify-center text-white font-bold text-lg">
                ◆
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                  {current.name}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-500 font-medium">
                  {current.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <Link
                href={current.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GitHub"
                className="w-9 h-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-800 hover:scale-110 transition-transform shadow-sm"
              >
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {/* Description */}
          <p className="text-zinc-600 text-base sm:text-lg max-w-3xl my-8 leading-relaxed">
            {current.description}
          </p>

          {/* Accordion + Live Interactive UI Preview */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Accordion list */}
            <div className="lg:col-span-6 space-y-3">
              {current.features.map((feat, idx) => {
                const isOpen = activeFeature === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveFeature(idx)}
                    className={`cursor-pointer rounded-2xl border transition-all p-5 ${
                      isOpen
                        ? "bg-white border-zinc-300 shadow-sm"
                        : "bg-white/40 border-zinc-200/60 hover:bg-white/70"
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold text-zinc-900 text-base sm:text-lg">
                      <span>{feat.title}</span>
                      <ChevronDown
                        size={18}
                        className={`text-zinc-400 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-zinc-900" : ""
                        }`}
                      />
                    </div>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-zinc-500 text-sm mt-2.5 leading-relaxed overflow-hidden"
                        >
                          {feat.desc}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 pt-4">
                {current.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-zinc-200/80 rounded-full text-xs font-medium text-zinc-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Mock Dashboard / Preview Card with realistic UI elements */}
            <div className="lg:col-span-6 bg-white border border-zinc-200/80 rounded-2xl p-6 shadow-sm min-h-[300px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-zinc-100 text-xs font-medium text-zinc-400">
                  <span>Architecture & Modules</span>
                  <span className="text-zinc-500 font-medium">
                    Verified Repo
                  </span>
                </div>

                <div className="space-y-3 mt-4">
                  <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-zinc-800">
                        {current.features[activeFeature]?.title || "Active Module"}
                      </div>
                      <div className="text-[11px] text-zinc-400 truncate max-w-[220px]">
                        github.com/rajveersinh-jadeja/{current.id}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-zinc-900 px-2.5 py-1 bg-white rounded-lg border border-zinc-200">
                      LIVE
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-zinc-50/70 border border-zinc-100 flex items-center justify-between text-xs">
                    <span className="text-zinc-600">Core Technologies</span>
                    <span className="font-semibold text-zinc-900">
                      {current.tech.slice(0, 3).join(" • ")}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-zinc-50/70 border border-zinc-100 flex items-center justify-between text-xs">
                    <span className="text-zinc-600">License & Codebase</span>
                    <span className="font-semibold text-zinc-900">Open Source</span>
                  </div>
                </div>
              </div>

              {/* Direct GitHub Link */}
              <div className="pt-6 mt-4 border-t border-zinc-100 flex items-center justify-between">
                <Link
                  href={current.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-900 hover:text-black transition-colors"
                >
                  <FaGithub size={15} />
                  <span>Inspect on GitHub</span>
                </Link>

                <Link
                  href={current.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black text-white text-xs font-semibold hover:bg-zinc-800 transition-colors"
                >
                  <span>Launch project</span>
                  <ExternalLink size={12} />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
