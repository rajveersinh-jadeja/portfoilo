"use client";

import React, { useEffect, useRef } from "react";

const FluidBall = () => {
  const ballRef = useRef(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const ballPos = useRef({ x: -100, y: -100 });
  const hasMoved = useRef(false);

  const speed = 0.08;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMouseMove = (e) => {
      if (!hasMoved.current && ballRef.current) {
        ballRef.current.style.opacity = "1";
        hasMoved.current = true;
      }
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId;

    const animate = () => {
      ballPos.current.x += (mousePos.current.x - ballPos.current.x) * speed;
      ballPos.current.y += (mousePos.current.y - ballPos.current.y) * speed;

      if (ballRef.current) {
        ballRef.current.style.transform = `translate3d(calc(${ballPos.current.x}px - 50%), calc(${ballPos.current.y}px - 50%), 0)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-30">
      {/* Subtle, soft light-theme ambient follower */}
      <div
        ref={ballRef}
        className="w-80 h-80 rounded-full opacity-0 transition-opacity duration-700 pointer-events-none blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(228, 228, 231, 0.45) 0%, rgba(244, 244, 245, 0) 70%)",
          willChange: "transform",
        }}
      />
    </div>
  );
};

export default FluidBall;
