"use client";

import { useEffect, useRef } from "react";

const STORY_TEXT =
  "I’m Rajveersinh, a full-stack developer who learns by building. I turn ideas into fast, thoughtful web apps with React, Next.js and Node, and I care about how things feel as much as how they work.";

const STORY_WORDS = STORY_TEXT.split(" ");

const STATS = [
  {
    value: 23,
    label: "Repositories on GitHub",
    variant: "story-c0 story-light",
  },
  {
    value: 4,
    label: "Backend case studies",
    variant: "story-c1",
  },
  {
    value: 6,
    label: "Core technologies in my stack",
    variant: "story-c2 story-light",
  },
];

export default function About() {
  const paragraphRef = useRef(null);
  const wordRefs = useRef([]);
  const countRefs = useRef([]);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rvEl = paragraphRef.current;

    if (still && rvEl) {
      wordRefs.current.forEach((el) => el?.classList.add("on"));
    }

    let rafId = 0;
    let ticking = false;

    const updateWords = () => {
      ticking = false;
      if (!rvEl) return;
      if (still) {
        wordRefs.current.forEach((el) => el?.classList.add("on"));
        return;
      }
      const vh = window.innerHeight || 1;
      const rect = rvEl.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35))
      );
      const revealedCount = Math.round(progress * STORY_WORDS.length);
      wordRefs.current.forEach((el, idx) => {
        if (el) {
          el.classList.toggle("on", idx < revealedCount);
        }
      });
    };

    const scheduleUpdate = () => {
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(updateWords);
      }
    };

    updateWords();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    const countRafs = [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          const el = entry.target;
          const target = Number(el.dataset.n || 0);

          if (still) {
            el.textContent = String(target);
            return;
          }

          const startTime = performance.now();
          const duration = 1400;

          const step = (now) => {
            const k = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - k, 3);
            el.textContent = String(Math.round(target * eased));
            if (k < 1) {
              const id = window.requestAnimationFrame(step);
              countRafs.push(id);
            }
          };

          const id = window.requestAnimationFrame(step);
          countRafs.push(id);
        });
      },
      { threshold: 0.5 }
    );

    countRefs.current.forEach((el) => {
      if (el) io.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
      countRafs.forEach((id) => window.cancelAnimationFrame(id));
      io.disconnect();
    };
  }, []);

  const handlePointerMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const my = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    card.style.setProperty("--mx", mx.toFixed(4));
    card.style.setProperty("--my", my.toFixed(4));
  };

  return (
    <section id="about" className="story-wrap bg-transparent">
      <style jsx global>{`
        .story-wrap {
          max-width: 1240px;
          margin: 0 auto;
          padding: 200px clamp(24px, 5.5vw, 72px) 170px;
        }
        .story-lbl {
          font-size: 13px;
          color: var(--fg-muted);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 34px;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: color 0.3s;
        }
        .story-lbl::before {
          content: "";
          width: 28px;
          height: 1px;
          background: currentColor;
        }
        .story-big {
          font-size: clamp(30px, 5.4vw, 76px);
          font-weight: 600;
          letter-spacing: -0.045em;
          line-height: 1.1;
          color: var(--fg);
          transition: color 0.3s;
        }
        .story-w {
          opacity: 0.16;
          transition: opacity 0.4s;
        }
        .story-w.on {
          opacity: 1;
        }
        .story-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 14px;
          margin-top: 90px;
        }
        .story-st {
          border-radius: 28px;
          padding: 28px;
          min-height: 260px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
          isolation: isolate;
          box-shadow: var(--card-shadow);
          transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
            border-color 0.3s, box-shadow 0.3s;
        }
        .story-st b {
          font-size: clamp(80px, 11vw, 170px);
          font-weight: 900;
          letter-spacing: -0.07em;
          line-height: 0.8;
        }
        .story-st span {
          font-size: 15px;
          font-weight: 500;
          opacity: 0.82;
        }
        .story-bg {
          position: absolute;
          inset: -12%;
          z-index: -1;
          transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
          transform: translate(
            calc(var(--mx, 0) * 26px),
            calc(var(--my, 0) * 20px)
          );
          background:
            radial-gradient(60% 70% at 65% 85%, var(--g1), transparent 72%),
            radial-gradient(50% 60% at 15% 10%, var(--g2), transparent 70%),
            var(--g0);
        }
        .story-st::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          mix-blend-mode: overlay;
          opacity: 0.6;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E");
        }
        .story-c0 {
          --g0: var(--grad-a-0);
          --g1: var(--grad-a-1);
          --g2: var(--grad-a-2);
          color: var(--grad-a-fg);
          border: 1px solid var(--grad-a-border);
        }
        .story-c1 {
          --g0: var(--grad-b-0);
          --g1: var(--grad-b-1);
          --g2: var(--grad-b-2);
          color: var(--grad-b-fg);
          border: 1px solid var(--grad-b-border);
          box-shadow: var(--card-accent-shadow);
        }
        .story-c2 {
          --g0: var(--grad-c-0);
          --g1: var(--grad-c-1);
          --g2: var(--grad-c-2);
          color: var(--grad-c-fg);
          border: 1px solid var(--grad-c-border);
        }
        @media (prefers-reduced-motion: reduce) {
          .story-w {
            opacity: 1;
          }
        }
        @media (max-width: 820px) {
          .story-wrap {
            padding: 120px 16px 100px;
          }
          .story-stats {
            grid-template-columns: 1fr;
          }
          .story-st {
            min-height: 200px;
          }
        }
      `}</style>

      <div className="story-lbl">Our story</div>

      <p ref={paragraphRef} className="story-big" id="rv">
        {STORY_WORDS.map((word, idx) => (
          <span key={`${word}-${idx}`}>
            <span
              ref={(el) => {
                wordRefs.current[idx] = el;
              }}
              className="story-w"
            >
              {word}
            </span>
            {idx < STORY_WORDS.length - 1 ? " " : ""}
          </span>
        ))}
      </p>

      <div className="story-stats">
        {STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className={`story-st ${stat.variant}`}
            onPointerMove={handlePointerMove}
          >
            <div className="story-bg" />
            <b
              ref={(el) => {
                countRefs.current[idx] = el;
              }}
              data-n={stat.value}
            >
              0
            </b>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
