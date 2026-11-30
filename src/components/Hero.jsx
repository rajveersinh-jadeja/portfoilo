"use client";

import { ArrowDown } from "lucide-react";

export default function Hero() {
  const handleScrollDown = () => {
    const target = document.getElementById("about") || document.getElementById("projects");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-[100dvh] min-h-[640px] max-h-[960px] flex flex-col justify-between px-6 sm:px-12 md:px-16 pt-16 sm:pt-20 pb-4 sm:pb-6 overflow-hidden select-none bg-transparent"
    >
      {/* Top Tier: Howdy Subtitle (all black text, no gradient/color on Web) */}
      <div className="w-full flex items-start justify-between z-20">
        <div className="max-w-md sm:max-w-xl pt-1">
          <p className="text-xl sm:text-2xl md:text-[25px] font-normal text-zinc-900 leading-snug tracking-tight">
            Howdy! Meet your trusted developer partner, crafting strong brands & high-performance apps for SaaS, AI and Web.
          </p>
        </div>
      </div>

      {/* Middle Spacer */}
      <div className="my-auto" />

      {/* Bottom Area: Massive Name Headline (Left/Center) + Scroll Down (Right) */}
      <div className="relative w-full mt-auto z-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-1">
        {/* Massive Name Headline */}
        <div className="relative overflow-hidden leading-none select-none">
          <h1 className="text-[14vw] sm:text-[13vw] md:text-[11.5vw] lg:text-[10.5vw] leading-[0.82] font-bold tracking-[-0.055em] text-zinc-950 whitespace-nowrap select-none drop-shadow-sm">
            Rajveersinh
          </h1>
        </div>

        {/* Scroll Down + ( ↓ ) Circle Indicator */}
        <div
          onClick={handleScrollDown}
          className="group flex items-center gap-3 cursor-pointer mb-2 sm:mb-3 pb-1 shrink-0 self-end"
        >
          <span className="text-xs sm:text-sm font-medium text-zinc-800 group-hover:text-black transition-colors">
            Scroll Down
          </span>
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-zinc-800/80 group-hover:border-black group-hover:bg-zinc-900 group-hover:text-white flex items-center justify-center text-zinc-800 transition-all shadow-xs">
            <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </section>
  );
}
