"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorBadge() {
  const [label, setLabel] = useState("");
  const [isTouch, setIsTouch] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 350, damping: 28 });
  const smoothY = useSpring(cursorY, { stiffness: 350, damping: 28 });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hasTouch =
        window.matchMedia("(pointer: coarse)").matches ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0;
      if (hasTouch) {
        setIsTouch(true);
        return;
      }
    }

    const handleMove = (e) => {
      cursorX.set(e.clientX + 24);
      cursorY.set(e.clientY - 28);

      const target = e.target.closest("[data-cursor]");
      if (target) {
        setLabel(target.getAttribute("data-cursor") || "");
      } else {
        setLabel("");
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [cursorX, cursorY]);

  if (isTouch || !label) return null;

  return (
    <motion.div
      style={{
        left: smoothX,
        top: smoothY,
        background: "var(--vnav-label-bg)",
        color: "var(--vnav-label-fg)",
        borderColor: "var(--nav-border)",
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.15 }}
      className="fixed z-[9998] pointer-events-none px-3.5 py-1.5 rounded-full text-xs font-medium shadow-xl backdrop-blur-sm border"
    >
      {label}
    </motion.div>
  );
}
