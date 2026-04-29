"use client";

import React, { useEffect, useRef } from 'react';

const FluidBall = () => {
  const ballRef = useRef(null);
  
  // Refs to track position without triggering re-renders
  const mousePos = useRef({ x: 0, y: 0 });
  const ballPos = useRef({ x: 0, y: 0 });
  const hasMoved = useRef(false);
  
  // Physics configuration
  const speed = 0.08; 

  useEffect(() => {
    // Only run in browser
    if (typeof window === 'undefined') return;

    const handleMouseMove = (e) => {
      // Fade in the ball on first movement
      if (!hasMoved.current && ballRef.current) {
        ballRef.current.style.opacity = '1';
        hasMoved.current = true;
      }
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId;

    const animate = () => {
      // Linear Interpolation (LERP) formula:
      // current + (target - current) * speed
      ballPos.current.x += (mousePos.current.x - ballPos.current.x) * speed;
      ballPos.current.y += (mousePos.current.y - ballPos.current.y) * speed;

      if (ballRef.current) {
        // We use transform3d for hardware acceleration (smoother performance)
        ballRef.current.style.transform = `translate3d(calc(${ballPos.current.x}px - 50%), calc(${ballPos.current.y}px - 50%), 0)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup to prevent memory leaks
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* The Fluid Ball */}
      <div 
        ref={ballRef}
        className="fixed top-0 left-0 w-12 h-12 rounded-full pointer-events-none z-50 opacity-0 transition-opacity duration-500"
        style={{ 
          background: 'radial-gradient(circle at 30% 30%, #225fee, #1557e5)',
          boxShadow: '0 0 40px rgba(34, 211, 238, 0.6)',
          willChange: 'transform' 
        }}
      ></div>

    </div>
  );
};

export default FluidBall;