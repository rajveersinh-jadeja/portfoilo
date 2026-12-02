"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowIBuild from "@/components/HowIBuild";
import Projects from "@/components/Projects";
import CaseStudies from "@/components/CaseStudies";
import About from "@/components/About";
import Exploring from "@/components/Exploring";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WebGLWaves from "@/components/WebGLWaves";
import CursorBadge from "@/components/CursorBadge";
import VerticalNav from "@/components/VerticalNav";
import SmoothScroll from "@/components/SmoothScroll";

const greetings = ["Hello", "Hola", "Bonjour", "नमस्ते", "你好"];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);
  const [currentGreeting, setCurrentGreeting] = useState("Hello");
  const [greetingState, setGreetingState] = useState<"show" | "hide" | "none">("show");
  const [panelExpanded, setPanelExpanded] = useState(false);
  const [introFading, setIntroFading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setIntroFinished(true);
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    async function runIntro() {
      await wait(150);
      if (cancelled) return;

      for (const word of greetings) {
        if (cancelled) return;
        setCurrentGreeting(word);
        setGreetingState("show");
        await wait(220);
        if (cancelled) return;

        setGreetingState("hide");
        await wait(140);
        if (cancelled) return;
      }

      setGreetingState("none");

      // Fast semicircle reveal
      setPanelExpanded(true);
      await wait(450);
      if (cancelled) return;

      // Auto-start fade while semicircle is still expanding
      setIntroFading(true);
      await wait(450);
      if (cancelled) return;

      setIntroFinished(true);
      document.body.style.overflow = "";
    }

    runIntro();

    return () => {
      cancelled = true;
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <>
      {/* Real Portfolio Content */}
      <div className="portfolio-actual min-h-screen relative overflow-x-clip bg-transparent">
        {introFinished && <SmoothScroll />}
        <WebGLWaves />
        <Navbar />
        <VerticalNav />
        <Hero key={introFading || introFinished ? "hero-enter" : "hero-wait"} />
        <About />
        <HowIBuild showRail={false} />
        <Projects />
        <CaseStudies />
        <Exploring />
        <Contact />
        <Footer />
        <CursorBadge />
      </div>

      {/* Cinematic Intro Overlay with Semicircle Reveal */}
      {!introFinished && (
        <div className={`intro-overlay ${introFading ? "finished" : ""}`}>
          {greetingState !== "none" && (
            <div key={currentGreeting} className={`greeting-text ${greetingState}`}>
              {currentGreeting}
            </div>
          )}

          <div className={`reveal-panel ${panelExpanded ? "expand" : ""}`} />
        </div>
      )}
    </>
  );
}
