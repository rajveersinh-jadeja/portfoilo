"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    title: "Discover",
    text: "Unpack the core problem, user needs, and system constraints before writing a single line of code.",
  },
  {
    title: "Design",
    text: "Shape the interface, motion and system architecture until the idea feels obvious.",
  },
  {
    title: "Build",
    text: "Write clean, fast code across frontend, backend and AI pipelines.",
  },
  {
    title: "Launch",
    text: "Ship it, measure it, and keep refining every detail.",
  },
];

const TWO_PI = Math.PI * 2;

function getShapeCoords(shapeIdx, particleIdx, totalParticles) {
  const normIdx = (particleIdx + 0.5) / totalParticles;
  const goldenFraction1 = (particleIdx * 0.61803398875) % 1;
  const goldenFraction2 = (particleIdx * 0.75487766625) % 1;

  if (shapeIdx === 0) {
    // 01: Sphere (Fibonacci lattice)
    const z = 1 - 2 * normIdx;
    const radiusAtZ = Math.sqrt(Math.max(0, 1 - z * z));
    const theta = particleIdx * 2.399963;
    return [Math.cos(theta) * radiusAtZ, z, Math.sin(theta) * radiusAtZ];
  }

  if (shapeIdx === 1) {
    // 02: Torus Knot / Ribbon
    const phi = normIdx * TWO_PI;
    const r = 2 + Math.cos(3 * phi);
    const theta = goldenFraction1 * TWO_PI;
    return [
      (r * Math.cos(2 * phi)) / 2.8 + Math.cos(theta) * 0.09,
      (r * Math.sin(2 * phi)) / 2.8 + Math.sin(theta) * 0.09,
      Math.sin(3 * phi) / 2.2 + (goldenFraction2 - 0.5) * 0.18,
    ];
  }

  if (shapeIdx === 2) {
    // 03: Cube / 3D Grid
    if (particleIdx % 5 === 0) {
      return [
        (goldenFraction1 - 0.5) * 0.6,
        (goldenFraction2 - 0.5) * 0.6,
        (normIdx - 0.5) * 0.6,
      ];
    }
    const face = particleIdx % 12;
    const u = (goldenFraction1 * 2 - 1) * 0.64;
    const v = face & 1 ? 0.64 : -0.64;
    const w = face & 2 ? 0.64 : -0.64;
    const axis = Math.floor(face / 4);
    return axis === 0 ? [u, v, w] : axis === 1 ? [v, u, w] : [v, w, u];
  }

  // 04: Spiral / Galaxy
  const radius = 0.08 + Math.sqrt(goldenFraction1) * 1.15;
  const theta =
    (particleIdx % 3) * (TWO_PI / 3) + radius * 3.6 + (goldenFraction2 - 0.5) * 0.7;
  return [
    Math.cos(theta) * radius,
    (normIdx - 0.5) * 0.18 * (1.3 - radius),
    Math.sin(theta) * radius,
  ];
}

export default function HowIBuild({ showRail = true }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const particleCount = window.innerWidth < 760 ? 1300 : 3000;
    const shapeCoordinates = steps.map((_, shapeIdx) =>
      Array.from({ length: particleCount }, (_, i) =>
        getShapeCoords(shapeIdx % 4, i, particleCount)
      )
    );

    const velocities = Array.from({ length: particleCount }, () => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
    }));

    const mousePos = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let animFrameId = 0;
    let idleRotation = 0;
    let smoothProgress = 0;
    let lastStep = -1;
    let isIntersecting = false;

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getScrollProgress = () => {
      const rect = section.getBoundingClientRect();
      const scrollableDist = Math.max(1, rect.height - window.innerHeight);
      return Math.min(1, Math.max(0, -rect.top / scrollableDist));
    };

    const render = () => {
      const targetProgress = getScrollProgress();
      smoothProgress +=
        (targetProgress - smoothProgress) * (prefersReducedMotion ? 1 : 0.09);

      const scaledStep = smoothProgress * (steps.length - 1);
      const stepFloor = Math.min(steps.length - 2, Math.floor(scaledStep));
      const stepFraction = scaledStep - stepFloor;
      const normalizedTransition = Math.min(
        1,
        Math.max(0, (stepFraction - 0.2) / 0.6)
      );
      const smoothHermite =
        normalizedTransition *
        normalizedTransition *
        (3 - 2 * normalizedTransition);
      const scatterFactor = Math.sin(smoothHermite * Math.PI);

      const roundedStep = Math.round(scaledStep);
      if (roundedStep !== lastStep) {
        lastStep = roundedStep;
        setActiveStep(roundedStep);
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${targetProgress})`;
      }

      if (!prefersReducedMotion) {
        idleRotation += 0.004;
      }

      const isMobile = width < 760;
      const centerX = width * (isMobile ? 0.5 : 0.65);
      const centerY = height * (isMobile ? 0.34 : 0.5);
      const particleRadius = Math.min(
        width * (isMobile ? 0.36 : 0.24),
        height * (isMobile ? 0.21 : 0.34)
      );

      const rotY = idleRotation + smoothProgress * Math.PI * 2;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(-0.45);
      const sinX = Math.sin(-0.45);

      ctx.clearRect(0, 0, width, height);
      const cs = getComputedStyle(document.documentElement);
      const darkMode = Number(cs.getPropertyValue("--shader-dk")) > 0.5;
      const pHue = Number(cs.getPropertyValue("--particle-hue")) || 218;
      const pLit = Number(cs.getPropertyValue("--particle-lit")) || (darkMode ? 70 : 64);

      for (let i = 0; i < particleCount; i++) {
        const pCurrent = shapeCoordinates[stepFloor][i];
        const pNext = shapeCoordinates[stepFloor + 1][i];
        const morphExpansion = 1 + scatterFactor * ((i % 17) / 17) * 0.9;

        const px =
          (pCurrent[0] + (pNext[0] - pCurrent[0]) * smoothHermite) *
          morphExpansion;
        const py =
          (pCurrent[1] + (pNext[1] - pCurrent[1]) * smoothHermite) *
          morphExpansion;
        const pz =
          (pCurrent[2] + (pNext[2] - pCurrent[2]) * smoothHermite) *
          morphExpansion;

        // 3D rotation
        const rotatedX = px * cosY - pz * sinY;
        const rotatedZ1 = px * sinY + pz * cosY;
        const rotatedY = py * cosX - rotatedZ1 * sinX;
        const rotatedZ = py * sinX + rotatedZ1 * cosX;

        // Perspective projection
        const perspective = 3.2 / (3.2 + rotatedZ);
        const screenX = centerX + rotatedX * particleRadius * perspective;
        const screenY = centerY + rotatedY * particleRadius * perspective;

        // Interactive mouse repulsion
        const particleVel = velocities[i];
        const dx = screenX + particleVel.x - mousePos.x;
        const dy = screenY + particleVel.y - mousePos.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 110 && dist > 0.1) {
          const force = (1 - dist / 110) * 2.4;
          particleVel.vx += (dx / dist) * force;
          particleVel.vy += (dy / dist) * force;
        }

        particleVel.vx = (particleVel.vx - particleVel.x * 0.04) * 0.86;
        particleVel.vy = (particleVel.vy - particleVel.y * 0.04) * 0.86;
        particleVel.x += particleVel.vx;
        particleVel.y += particleVel.vy;

        const depthFactor = Math.min(1, Math.max(0, (1.2 - rotatedZ) / 2.4));

        ctx.fillStyle =
          i % 9 === 0
            ? darkMode
              ? `rgba(244, 246, 251, ${0.32 + depthFactor * 0.65})`
              : `rgba(10, 10, 12, ${0.25 + depthFactor * 0.65})`
            : `hsla(${pHue + (i % 5) * 5}, 95%, ${
                pLit - depthFactor * (darkMode ? 10 : 16)
              }%, ${0.3 + depthFactor * 0.7})`;

        const pSize = (1 + depthFactor * 2) * perspective;
        ctx.fillRect(
          screenX + particleVel.x - pSize / 2,
          screenY + particleVel.y - pSize / 2,
          pSize,
          pSize
        );
      }

      if (isIntersecting) {
        animFrameId = requestAnimationFrame(render);
      }
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mousePos.x = e.clientX - rect.left;
      mousePos.y = e.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      mousePos.x = -9999;
      mousePos.y = -9999;
    };

    const handlePointerDown = (e) => {
      if (e.target.closest("button")) return;
      handlePointerMove(e);
      velocities.forEach((vel) => {
        const angle = Math.random() * TWO_PI;
        const speed = Math.random() * 26;
        vel.vx += Math.cos(angle) * speed;
        vel.vy += Math.sin(angle) * speed;
      });
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isIntersecting = entry.isIntersecting;
      cancelAnimationFrame(animFrameId);
      if (isIntersecting) {
        animFrameId = requestAnimationFrame(render);
      }
    });
    intersectionObserver.observe(section);

    section.addEventListener("pointermove", handlePointerMove);
    section.addEventListener("pointerleave", handlePointerLeave);
    section.addEventListener("pointerup", handlePointerLeave);
    section.addEventListener("pointerdown", handlePointerDown);

    return () => {
      cancelAnimationFrame(animFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      section.removeEventListener("pointerup", handlePointerLeave);
      section.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  const scrollToStep = (stepIdx) => {
    const section = sectionRef.current;
    if (!section) return;
    const startY = section.getBoundingClientRect().top + window.scrollY;
    const targetScroll =
      startY +
      (stepIdx / (steps.length - 1)) * (section.offsetHeight - window.innerHeight);
    if (window.__lenis) {
      window.__lenis.scrollTo(targetScroll);
    } else {
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  const formatNumber = (num) => String(num + 1).padStart(2, "0");

  return (
    <section
      id="how-i-build"
      ref={sectionRef}
      className="ps"
      style={{ height: `${steps.length * 110}vh` }}
    >
      <style jsx global>{`
        .ps {
          position: relative;
          width: 100%;
          color: var(--fg);
          transition: color 0.3s;
        }
        .ps-stage {
          position: sticky;
          top: 0;
          height: 100vh;
          height: 100svh;
          overflow: hidden;
        }
        .ps-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }
        .ps-tag {
          position: absolute;
          left: 4vw;
          top: 3.5vh;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: var(--fg);
          background: var(--ps-tag-bg);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid var(--ps-tag-border);
          padding: 6px 14px;
          border-radius: 9999px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
          z-index: 10;
          transition: background 0.3s, color 0.3s, border-color 0.3s;
        }
        .ps-giant {
          position: absolute;
          left: 3vw;
          top: 9vh;
          font-size: clamp(150px, 30vw, 460px);
          font-weight: 800;
          letter-spacing: -0.07em;
          line-height: 1;
          height: 1em;
          overflow: hidden;
          color: var(--ps-giant);
          pointer-events: none;
          user-select: none;
        }
        .ps-giant div {
          transition: transform 0.9s cubic-bezier(0.8, 0, 0.1, 1);
        }
        .ps-giant span {
          display: block;
          height: 1em;
          padding-right: 0.08em;
        }
        .ps-copy {
          position: absolute;
          left: 4vw;
          bottom: 11vh;
          max-width: min(620px, 80vw);
          pointer-events: none;
          visibility: hidden;
          transition: visibility 0s 0.4s;
        }
        .ps-copy.on {
          visibility: visible;
          transition: none;
        }
        .ps-copy h2 {
          margin: 0 0 14px;
          font-size: clamp(56px, 9.5vw, 150px);
          font-weight: 700;
          letter-spacing: -0.055em;
          line-height: 1;
        }
        .ps-mask {
          display: inline-block;
          overflow: hidden;
          vertical-align: top;
          padding: 0 0.04em 0.14em;
          margin: 0 -0.04em;
        }
        .ps-mask > span {
          display: inline-block;
          transform: translateY(125%);
          transition: transform 0.3s;
        }
        .ps-copy.on .ps-mask > span {
          transform: none;
          transition: transform 0.8s cubic-bezier(0.2, 1, 0.25, 1);
        }
        .ps-copy p {
          margin: 0;
          max-width: 40ch;
          font-size: clamp(16px, 1.5vw, 22px);
          line-height: 1.45;
          opacity: 0;
          translate: 0 16px;
          transition: 0.3s;
        }
        .ps-copy.on p {
          opacity: 1;
          translate: 0 0;
          transition: 0.7s 0.4s;
        }
        .ps-rail {
          position: absolute;
          right: 4vw;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          z-index: 20;
        }
        .ps-rail button {
          display: flex;
          flex-direction: column;
          align-items: center;
          background: none;
          border: 0;
          padding: 4px 10px;
          font: inherit;
          font-size: 13px;
          color: #9a9aa0;
          cursor: pointer;
          transition: color 0.3s ease;
        }
        .ps-rail button.on {
          color: #0a0a0c;
          font-weight: 700;
        }
        .ps-rail i {
          width: 1px;
          height: 0;
          margin: 0;
          background: currentColor;
          transition: height 0.5s cubic-bezier(0.2, 1, 0.25, 1), margin-top 0.5s;
        }
        .ps-rail button.on i {
          height: 34px;
          margin-top: 10px;
        }
        .ps-bar {
          position: absolute;
          left: 4vw;
          right: 4vw;
          bottom: 5vh;
          height: 1px;
          background: var(--ps-bar-bg);
        }
        .ps-bar i {
          display: block;
          height: 100%;
          background: var(--ps-bar-fill);
          transform-origin: left;
          transform: scaleX(0);
        }
        @media (max-width: 760px) {
          .ps-tag {
            display: none;
          }
          .ps-copy {
            left: 20px;
            right: 52px;
            bottom: 10vh;
          }
          .ps-rail {
            right: 8px;
          }
          .ps-bar {
            left: 20px;
            right: 20px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ps * {
            transition: none !important;
          }
        }
      `}</style>

      <div className="ps-stage">
        {/* Section Name Pill */}
        <div className="ps-tag select-none">
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: "var(--ps-bar-fill)" }}
          />
          <span>How I build</span>
        </div>

        {/* Giant Number Indicator */}
        <div className="ps-giant" aria-hidden="true">
          <div style={{ transform: `translateY(${-activeStep}em)` }}>
            {steps.map((step, idx) => (
              <span key={step.title}>{formatNumber(idx)}</span>
            ))}
          </div>
        </div>

        {/* Particle Canvas */}
        <canvas ref={canvasRef} className="ps-canvas" aria-hidden="true" />

        {/* Step Copy with Letter Mask Animations */}
        {steps.map((step, idx) => (
          <div
            key={step.title}
            className={`ps-copy ${idx === activeStep ? "on" : ""}`}
          >
            <h2 aria-label={step.title}>
              {step.title.split("").map((char, charIdx) => (
                <span key={charIdx} aria-hidden="true" className="ps-mask">
                  <span
                    style={{
                      transitionDelay:
                        idx === activeStep ? `${0.15 + charIdx * 0.035}s` : "0s",
                    }}
                  >
                    {char}
                  </span>
                </span>
              ))}
            </h2>
            <p>{step.text}</p>
          </div>
        ))}

        {/* Chapter Rail */}
        {showRail && (
          <nav className="ps-rail" aria-label="Chapters">
            {steps.map((step, idx) => (
              <button
                key={step.title}
                className={idx === activeStep ? "on" : ""}
                onClick={() => scrollToStep(idx)}
                aria-label={step.title}
                aria-current={idx === activeStep ? "step" : undefined}
              >
                {formatNumber(idx)}
                <i />
              </button>
            ))}
          </nav>
        )}

        {/* Bottom Horizontal Progress Bar */}
        <div className="ps-bar">
          <i ref={progressBarRef} />
        </div>
      </div>
    </section>
  );
}
