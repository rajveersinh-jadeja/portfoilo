"use client";

import { useEffect, useRef } from "react";

const PROJECTS = [
  {
    title: "Portfolio",
    theme: "l",
    artClass: "c1",
    description:
      "My personal portfolio showcasing projects, skills and my development journey, built type-safe and deployed on Vercel.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    urlLabel: "portfoilo-sable-ten.vercel.app",
    live: "https://portfoilo-sable-ten.vercel.app",
    code: "https://github.com/rajveersinh-jadeja/portfoilo",
    chips: ["Next.js", "Vercel"],
  },
  {
    title: "React Final",
    theme: "d",
    artClass: "c0",
    description:
      "A React application focused on component architecture, state management and clean frontend development.",
    tags: ["React", "JavaScript"],
    urlLabel: "github.com/rajveersinh-jadeja/react-final-project",
    code: "https://github.com/rajveersinh-jadeja/react-final-project",
    chips: ["React", "Hooks"],
  },
  {
    title: "Redux App",
    theme: "l",
    artClass: "c1",
    description:
      "Predictable application state with actions, reducers and a single centralized store.",
    tags: ["React", "Redux", "JavaScript"],
    urlLabel: "github.com/rajveersinh-jadeja/redux-project",
    code: "https://github.com/rajveersinh-jadeja/redux-project",
    chips: ["Redux", "Store"],
  },
  {
    title: "Blog Project",
    theme: "d",
    artClass: "c0",
    description:
      "A server-side blog exploring routing, authentication, sessions and backend development.",
    tags: ["Node.js", "Express", "EJS"],
    urlLabel: "github.com/rajveersinh-jadeja/blog-project",
    code: "https://github.com/rajveersinh-jadeja/blog-project",
    chips: ["Node.js", "Express"],
  },
];

export default function Projects() {
  const stageRef = useRef(null);
  const slideRefs = useRef([]);
  const winRefs = useRef([]);
  const numTrackRef = useRef(null);
  const pbRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = PROJECTS.length;

    let nx = 0;
    let ny = 0;
    let sx = 0;
    let sy = 0;
    let activeIdx = -1;
    let inView = false;
    let rafId = 0;

    const update = () => {
      const vh = window.innerHeight || 1;
      const r = stage.getBoundingClientRect();
      const scrollable = Math.max(1, r.height - vh);
      const q = Math.max(0, Math.min(1, -r.top / scrollable));
      const s = Math.min(q * total, total - 0.0001);
      const ix = Math.floor(s);
      const stageVisible = r.top < vh && r.bottom > 0;

      if (still) {
        sx = 0;
        sy = 0;
      } else {
        sx += (nx - sx) * 0.07;
        sy += (ny - sy) * 0.07;
      }

      slideRefs.current.forEach((el, i) => {
        if (!el) return;
        const a = i === 0 ? 1 : Math.max(0, Math.min(1, (s - i) * 3.2));
        const lp = Math.max(0, Math.min(1, s - i));
        const rr = (1 - a) * 40;

        el.style.clipPath =
          i === 0
            ? "none"
            : `inset(${(1 - a) * 100}% 0 0 0 round ${rr}vw ${rr}vw 0 0)`;
        el.style.setProperty("--lp", lp.toFixed(3));
        el.style.setProperty("--px", sx.toFixed(3));
        el.style.setProperty("--py", sy.toFixed(3));

        const f = s - ix;
        const on =
          stageVisible &&
          ((i === ix && (i === 0 || a > 0.55)) || (i === ix - 1 && f <= 0.17));
        el.classList.toggle("on", on);

        const w = winRefs.current[i];
        if (w) {
          w.style.setProperty("--ry", `${(sx * 9 + (lp - 0.5) * -14).toFixed(2)}deg`);
          w.style.setProperty("--rx", `${(-sy * 7 + (lp - 0.5) * 8).toFixed(2)}deg`);
        }
      });

      const cur = Math.min(total - 1, Math.max(0, Math.floor(s + 0.2)));
      if (cur !== activeIdx) {
        activeIdx = cur;
        if (numTrackRef.current) {
          numTrackRef.current.style.setProperty("--k", String(cur));
        }
      }

      if (pbRef.current) {
        pbRef.current.style.width = `${q * 100}%`;
      }
    };

    const tick = () => {
      update();
      if (inView) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e) => {
      nx = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
      ny = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
    };

    const onScroll = () => {
      if (!inView) {
        update();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        window.cancelAnimationFrame(rafId);
        if (inView) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          update();
        }
      },
      { rootMargin: "200px 0px" }
    );

    update();
    io.observe(stage);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="projects" className="proj-section bg-transparent">
      <style jsx global>{`
        .proj-section {
          --o: cubic-bezier(0.2, 0.8, 0.2, 1);
          --e: cubic-bezier(0.7, 0, 0.2, 1);
          padding-top: 110px;
          padding-bottom: 40px;
        }
        .proj-intro {
          max-width: 900px;
          margin: 0 auto;
          padding: 40px 24px 64px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }
        .proj-eyebrow {
          font-size: 13px;
          color: var(--fg-muted);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: color 0.3s;
        }
        .proj-eyebrow::before,
        .proj-eyebrow::after {
          content: "";
          width: 24px;
          height: 1px;
          background: currentColor;
        }
        .proj-intro h2 {
          font-size: clamp(44px, 7.5vw, 108px);
          font-weight: 900;
          letter-spacing: -0.055em;
          line-height: 0.95;
          color: var(--fg);
          transition: color 0.3s;
        }
        .proj-intro p {
          max-width: 480px;
          font-size: 17px;
          line-height: 1.6;
          color: var(--fg-muted);
          transition: color 0.3s;
        }
        .proj-stage {
          height: 540vh;
          position: relative;
        }
        .proj-pin {
          position: sticky;
          top: 0;
          height: 100svh;
          overflow: hidden;
          background: var(--stage-bg);
        }
        .proj-sc {
          position: absolute;
          inset: 0;
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          align-items: center;
          gap: 24px;
          padding: 110px clamp(68px, 6.5vw, 110px) 90px 5vw;
          color: var(--tx);
          isolation: isolate;
          background: radial-gradient(
              60% 70% at calc(72% + var(--px, 0) * 8%) calc(85% + var(--py, 0) * 8%),
              var(--bB),
              transparent 70%
            ),
            var(--bA);
          will-change: clip-path;
        }
        .proj-sc.l {
          --bA: var(--stage-light-a);
          --bB: var(--stage-light-b);
          --tx: var(--stage-light-fg);
        }
        .proj-sc.d {
          --bA: var(--stage-dark-a);
          --bB: var(--stage-dark-b);
          --tx: var(--stage-dark-fg);
        }
        .proj-sc::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          mix-blend-mode: overlay;
          opacity: 0.55;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E");
        }
        .proj-big {
          position: absolute;
          right: -2vw;
          bottom: -6vw;
          font-size: 34vw;
          font-weight: 900;
          letter-spacing: -0.09em;
          line-height: 0.8;
          opacity: 0.08;
          z-index: -1;
          pointer-events: none;
          transform: translateY(calc(var(--lp, 0) * -8vw));
        }
        .proj-t {
          overflow: hidden;
          padding-bottom: 0.12em;
          font-size: clamp(46px, 8.2vw, 140px);
          font-weight: 900;
          letter-spacing: -0.065em;
          line-height: 0.95;
        }
        .proj-t span {
          display: inline-block;
          transform: translateY(110%) rotate(6deg);
          transition: transform 1s var(--o) calc(var(--i) * 40ms);
        }
        .proj-sc.on .proj-t span {
          transform: none;
        }
        .proj-fx {
          opacity: 0;
          transform: translateY(26px);
          transition: opacity 0.8s 0.35s, transform 0.9s var(--o) 0.35s;
        }
        .proj-sc.on .proj-fx {
          opacity: 1;
          transform: none;
        }
        .proj-sc p {
          margin: 22px 0;
          max-width: 440px;
          line-height: 1.65;
          font-size: 17px;
          opacity: 0.78;
        }
        .proj-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 26px;
        }
        .proj-tags i {
          font-style: normal;
          font-size: 12px;
          font-weight: 500;
          padding: 5px 12px;
          border: 1px solid currentColor;
          border-radius: 999px;
          opacity: 0.65;
        }
        .proj-links {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .proj-btn {
          display: inline-block;
          font-size: 14px;
          font-weight: 500;
          padding: 14px 24px;
          border-radius: 999px;
          border: 1px solid currentColor;
          transition: transform 0.3s var(--o), background 0.3s, color 0.3s;
          white-space: nowrap;
        }
        .proj-btn:hover {
          transform: translateY(-2px);
        }
        .proj-btn.p {
          background: var(--tx);
          color: var(--stage-dark-fg);
          border-color: var(--tx);
        }
        .proj-sc.d .proj-btn.p {
          color: var(--stage-light-fg);
        }
        .proj-dev {
          perspective: 1200px;
          display: grid;
          place-items: center;
        }
        .proj-win {
          position: relative;
          width: min(40vw, 520px);
          aspect-ratio: 4 / 3;
          border-radius: 22px;
          background: var(--win-bg);
          box-shadow: 0 60px 100px -30px rgba(8, 18, 70, 0.6);
          transform-style: preserve-3d;
          transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
          display: flex;
          flex-direction: column;
          will-change: transform;
        }
        .proj-bar {
          height: 38px;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 0 16px;
          color: var(--win-bar-fg);
          font-size: 12px;
          border-bottom: 1px solid var(--win-bar-border);
        }
        .proj-bar i {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--win-dot-bg);
          flex-shrink: 0;
        }
        .proj-bar span {
          margin-left: 10px;
          background: var(--win-url-bg);
          padding: 4px 12px;
          border-radius: 999px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .proj-art {
          flex: 1;
          border-radius: 0 0 22px 22px;
          overflow: hidden;
          position: relative;
          background:
            radial-gradient(60% 80% at 65% 90%, var(--g1), transparent 72%),
            radial-gradient(50% 60% at 15% 10%, var(--g2), transparent 70%),
            var(--g0);
        }
        .proj-art::after {
          content: "";
          position: absolute;
          inset: 0;
          mix-blend-mode: overlay;
          opacity: 0.6;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E");
        }
        .proj-art b {
          position: absolute;
          left: 18px;
          bottom: -0.08em;
          font-size: clamp(90px, 14vw, 210px);
          font-weight: 900;
          letter-spacing: -0.08em;
          line-height: 0.8;
          color: #ffffff;
          transform: translateZ(60px);
        }
        .proj-art.c0 {
          --g0: var(--grad-a-0);
          --g1: var(--grad-a-1);
          --g2: var(--grad-a-2);
        }
        .proj-art.c1 {
          --g0: var(--grad-b-0);
          --g1: var(--grad-b-1);
          --g2: var(--grad-b-2);
        }
        .proj-chip {
          position: absolute;
          padding: 9px 16px;
          border-radius: 999px;
          background: var(--chip-bg);
          color: var(--chip-fg);
          font-size: 13px;
          font-weight: 600;
          backdrop-filter: blur(8px);
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.3);
          transform: translateZ(110px);
        }
        .proj-chip.a {
          right: -4%;
          top: 18%;
        }
        .proj-chip.b {
          left: -5%;
          bottom: 22%;
          transform: translateZ(150px);
        }
        .proj-hud {
          position: absolute;
          inset: 0;
          z-index: 20;
          pointer-events: none;
          color: #ffffff;
          mix-blend-mode: difference;
        }
        .proj-cnt {
          position: absolute;
          left: 5vw;
          bottom: 34px;
          display: flex;
          align-items: flex-end;
          gap: 10px;
          font-weight: 600;
          font-size: 15px;
        }
        .proj-num {
          height: 1em;
          overflow: hidden;
          font-size: clamp(40px, 6vw, 84px);
          font-weight: 900;
          letter-spacing: -0.06em;
          line-height: 1;
        }
        .proj-num > div {
          transition: transform 0.8s var(--e);
          transform: translateY(calc(var(--k, 0) * -1em));
        }
        .proj-num b {
          display: block;
          height: 1em;
          font-weight: inherit;
        }
        .proj-hint {
          position: absolute;
          right: clamp(72px, 7vw, 110px);
          bottom: 40px;
          font-size: 13px;
          opacity: 0.8;
        }
        .proj-pb {
          position: absolute;
          left: 0;
          bottom: 0;
          height: 3px;
          background: #ffffff;
          width: 0;
        }
        @media (prefers-reduced-motion: reduce) {
          .proj-t span,
          .proj-fx {
            transition: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
        }
        @media (max-width: 820px) {
          .proj-section {
            padding-top: 72px;
            padding-bottom: 20px;
          }
          .proj-intro {
            padding: 20px 16px 40px;
          }
          .proj-sc {
            grid-template-columns: 1fr;
            align-content: center;
            padding: 84px 56px 90px 20px;
            gap: 10px;
          }
          .proj-sc p {
            font-size: 14px;
            margin: 12px 0;
          }
          .proj-tags {
            display: none;
          }
          .proj-win {
            width: 68vw;
          }
          .proj-art b {
            font-size: 90px;
          }
          .proj-chip {
            font-size: 11px;
            padding: 7px 12px;
          }
          .proj-dev {
            order: 2;
          }
          .proj-t {
            font-size: clamp(40px, 12vw, 80px);
          }
          .proj-hint {
            display: none;
          }
        }
      `}</style>

      {/* Centered Section Title */}
      <div className="proj-intro">
        <span className="proj-eyebrow">Selected Work</span>
        <h2>Projects</h2>
        <p>
          Full-stack and frontend builds crafted with React, Next.js, Redux, and
          Node.js.
        </p>
      </div>

      {/* Sticky Scroll-Wipe Showcase Stage */}
      <div ref={stageRef} className="proj-stage">
        <div className="proj-pin">
          {PROJECTS.map((project, i) => (
            <div
              key={project.title}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              className={`proj-sc ${project.theme} ${i === 0 ? "on" : ""}`}
              style={{ zIndex: i + 1 }}
            >
              <div className="proj-big" aria-hidden="true">
                0{i + 1}
              </div>

              <div>
                <div className="proj-t" aria-label={project.title}>
                  {project.title.split("").map((ch, charIdx) =>
                    ch === " " ? (
                      " "
                    ) : (
                      <span
                        key={`${project.title}-${charIdx}`}
                        aria-hidden="true"
                        style={{ "--i": charIdx }}
                      >
                        {ch}
                      </span>
                    )
                  )}
                </div>

                <p className="proj-fx">{project.description}</p>

                <div className="proj-tags proj-fx">
                  {project.tags.map((tag) => (
                    <i key={tag}>{tag}</i>
                  ))}
                </div>

                <div className="proj-links proj-fx">
                  {project.live && (
                    <a
                      className="proj-btn p"
                      data-cursor="Open"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live demo ↗
                    </a>
                  )}
                  <a
                    className={`proj-btn${project.live ? "" : " p"}`}
                    data-cursor="Code"
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Code ↗
                  </a>
                </div>
              </div>

              <div className="proj-dev proj-fx">
                <div
                  ref={(el) => {
                    winRefs.current[i] = el;
                  }}
                  className="proj-win"
                >
                  <div className="proj-bar">
                    <i />
                    <i />
                    <i />
                    <span>{project.urlLabel}</span>
                  </div>
                  <div className={`proj-art ${project.artClass}`}>
                    <b>0{i + 1}</b>
                  </div>
                  <span className="proj-chip a">{project.chips[0]}</span>
                  <span className="proj-chip b">{project.chips[1]}</span>
                </div>
              </div>
            </div>
          ))}

          {/* HUD */}
          <div className="proj-hud">
            <div className="proj-cnt">
              <div className="proj-num">
                <div ref={numTrackRef}>
                  {PROJECTS.map((p, i) => (
                    <b key={p.title}>0{i + 1}</b>
                  ))}
                </div>
              </div>
              <span>/ 0{PROJECTS.length}</span>
            </div>
            <span className="proj-hint">Scroll ↓</span>
            <div ref={pbRef} className="proj-pb" />
          </div>
        </div>
      </div>
    </section>
  );
}
