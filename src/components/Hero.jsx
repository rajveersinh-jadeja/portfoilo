"use client";

import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

export default function Hero() {
  const scrollToTarget = (selector) => {
    const target = document.querySelector(selector);
    if (!target) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollDown = () => {
    const target = document.getElementById("about") || document.getElementById("projects");
    if (!target) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target);
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-[100dvh] min-h-[640px] max-h-[960px] flex flex-col justify-between px-6 sm:px-12 md:px-16 pt-16 sm:pt-20 pb-4 sm:pb-6 overflow-hidden select-none bg-transparent"
    >
      {/* Top Tier: Howdy Subtitle + Action Buttons */}
      <div className="w-full flex items-start justify-between z-20">
        <div className="max-w-md sm:max-w-xl pt-1">
          <p className="text-xl sm:text-2xl md:text-[25px] font-normal text-[var(--fg)] leading-snug tracking-tight transition-colors">
            Howdy! Meet your trusted developer partner, crafting strong brands &amp; high-performance apps for SaaS, AI and Web.
          </p>

          <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#projects");
              }}
              style={{
                background: "var(--btn-primary-bg)",
                color: "var(--btn-primary-fg)",
                borderColor: "var(--btn-primary-border)",
              }}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm sm:text-[15px] font-semibold border shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>See work</span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href="/resume.pdf"
              download="Rajveersinh_Jadeja_Resume.pdf"
              style={{
                background: "var(--btn-secondary-bg)",
                color: "var(--btn-secondary-fg)",
                borderColor: "var(--btn-secondary-border)",
              }}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm sm:text-[15px] font-semibold border backdrop-blur-md hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Download size={15} />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>

      {/* Middle Spacer */}
      <div className="my-auto" />

      {/* Bottom Area: Massive Name Headline (Left/Center) + Scroll Down (Right) */}
      <div className="relative w-full mt-auto z-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-1">
        {/* Massive Name Headline */}
        <div className="relative overflow-hidden leading-none select-none">
          <h1 className="text-[14vw] sm:text-[13vw] md:text-[11.5vw] lg:text-[10.5vw] leading-[0.82] font-bold tracking-[-0.055em] text-[var(--fg)] whitespace-nowrap select-none drop-shadow-sm transition-colors">
            Rajveersinh
          </h1>
        </div>

        {/* Scroll Down + ( ↓ ) Circle Indicator */}
        <div
          onClick={handleScrollDown}
          className="group flex items-center gap-3 cursor-pointer mb-2 sm:mb-3 pb-1 shrink-0 self-end"
        >
          <span className="text-xs sm:text-sm font-medium text-[var(--fg)] opacity-85 group-hover:opacity-100 transition-opacity">
            Scroll Down
          </span>
          <span
            style={{
              borderColor: "var(--btn-secondary-border)",
              color: "var(--fg)",
            }}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center transition-all shadow-xs group-hover:scale-105"
          >
            <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </section>
  );
}
