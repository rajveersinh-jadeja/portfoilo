"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const words = [
  { text: "Hello", lang: "English" },
  { text: "你好", lang: "Mandarin" },
  { text: "Hola", lang: "Spanish" },
  { text: "नमस्ते", lang: "Hindi" },
  { text: "Bonjour", lang: "French" },
];

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const [isExiting, setIsExiting] = useState(false);
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    setDimension({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const handleResize = () => {
      setDimension({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Cycle through the 5 greetings
  useEffect(() => {
    if (index === words.length - 1) {
      // Pause on the final greeting, then initiate the liquid dome exit
      const exitTimer = setTimeout(() => {
        setIsExiting(true);
      }, 700);

      const completeTimer = setTimeout(() => {
        onComplete();
      }, 1800); // Allow full upward liquid arc to complete

      return () => {
        clearTimeout(exitTimer);
        clearTimeout(completeTimer);
      };
    }

    // First word takes longer so user sees it enter with blur and sharpen in the middle
    const delay = index === 0 ? 1200 : 360;
    const wordTimer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(wordTimer);
  }, [index, onComplete]);

  const w = dimension.width || 1920;
  const h = dimension.height || 1080;

  // The liquid half-rounded dome wave that sweeps up, hits the top, and spreads to the corners
  const initialSvgPath = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h} 0 ${h} L0 0`;
  const targetSvgPath = `M0 0 L${w} 0 L${w} 0 Q${w / 2} -450 0 0 L0 0`;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.8 } }}
      className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center overflow-hidden"
    >
      {/* Liquid curved curtain SVG */}
      <svg className="absolute top-0 left-0 w-full h-[calc(100%+450px)] pointer-events-none z-10 fill-[#09090b]">
        <motion.path
          ref={pathRef}
          initial={{ d: initialSvgPath }}
          animate={
            isExiting
              ? {
                  d: targetSvgPath,
                  transition: {
                    duration: 1.15,
                    ease: [0.76, 0, 0.24, 1],
                  },
                }
              : { d: initialSvgPath }
          }
        />
      </svg>

      {/* Multilingual Greetings sequence */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center select-none">
        <AnimatePresence mode="wait">
          {!isExiting && (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 50,
                filter: "blur(24px)",
                scale: 0.88,
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                scale: 1,
                transition: {
                  duration: index === 0 ? 0.85 : 0.28,
                  ease: [0.16, 1, 0.3, 1],
                },
              }}
              exit={{
                opacity: 0,
                y: -35,
                filter: "blur(14px)",
                scale: 1.08,
                transition: {
                  duration: 0.22,
                  ease: [0.7, 0, 0.84, 0],
                },
              }}
              className="flex items-center gap-3.5 text-white"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_12px_#fbbf24]" />
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight font-heading">
                {words[index].text}
              </h1>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Language Subtitle */}
        {!isExiting && (
          <motion.div
            key={`lang-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-[11px] sm:text-xs uppercase tracking-widest text-zinc-400 mt-4 font-mono"
          >
            {words[index].lang}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
