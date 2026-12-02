"use client";

import { useEffect, useRef, useState } from "react";

const defaultSections = [
  { id: "how-i-build", label: "How I build" },
  { id: "projects", label: "Work" },
  { id: "exploring", label: "Exploring" },
  { id: "contact", label: "Inquiries" },
];

export default function VerticalNav({ sections = defaultSections }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const tracksRef = useRef([]);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const threshold = window.innerHeight * 0.4;
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;
      let currentIdx = 0;

      const rects = sections.map((s) => {
        // Support finding section by id or fallback aliases
        let el = document.getElementById(s.id);
        if (!el && s.id === "how-i-build") el = document.getElementById("story") || document.getElementById("about");
        if (!el && s.id === "projects") el = document.getElementById("work");
        if (!el && s.id === "contact") el = document.getElementById("inquiries");
        return el?.getBoundingClientRect();
      });

      rects.forEach((rect, idx) => {
        if (rect && rect.top <= threshold) {
          currentIdx = idx;
        }
      });

      if (atBottom) {
        currentIdx = sections.length - 1;
      }

      setActiveIdx(currentIdx);

      const targetRect = rects[currentIdx];
      const progress = targetRect
        ? atBottom
          ? 1
          : Math.min(1, Math.max(0, (threshold - targetRect.top) / targetRect.height))
        : 0;

      tracksRef.current.forEach((trackEl, idx) => {
        if (trackEl) {
          trackEl.style.transform = `scaleY(${idx < currentIdx ? 1 : idx === currentIdx ? progress : 0
            })`;
        }
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);

    const resizeObserver = new ResizeObserver(onScroll);
    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      resizeObserver.disconnect();
    };
  }, [sections]);

  const scrollTo = (id) => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let el = document.getElementById(id);
    if (!el && id === "how-i-build") el = document.getElementById("story") || document.getElementById("about");
    if (!el && id === "projects") el = document.getElementById("work");
    if (!el && id === "contact") el = document.getElementById("inquiries");
    if (!el) return;
    if (smooth && window.__lenis) {
      window.__lenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    }
  };

  return (
    <nav className="vn" aria-label="Page sections">
      <style jsx global>{`
        .vn {
          position: fixed;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 50;
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 8px;
          border-radius: 99px;
          background: var(--vnav-bg);
          border: 1px solid var(--vnav-border);
          box-shadow: 0 14px 34px var(--nav-shadow);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          user-select: none;
        }
        .vn button {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 36px;
          height: 40px;
          padding: 6px 0;
          border: 0;
          border-radius: 99px;
          background: transparent;
          color: var(--vnav-muted);
          font: inherit;
          cursor: pointer;
          transition: height 0.5s cubic-bezier(0.3, 1.35, 0.4, 1), background 0.3s,
            color 0.3s;
        }
        .vn button:hover {
          color: var(--vnav-fg);
          background: var(--vnav-hover-bg);
        }
        .vn button.on {
          height: 96px;
          color: var(--vnav-fg);
          background: var(--vnav-active-bg);
        }
        .vn button:focus-visible {
          outline: 2px solid var(--vnav-track-fill);
          outline-offset: 2px;
        }
        .vn-num {
          font-size: 11px;
          font-weight: 600;
          line-height: 1;
          font-variant-numeric: tabular-nums;
        }
        .vn-track {
          position: relative;
          width: 3px;
          height: 0;
          flex: none;
          border-radius: 3px;
          overflow: hidden;
          background: var(--vnav-track-bg);
          opacity: 0;
          transition: height 0.5s, opacity 0.3s;
        }
        .vn button.on .vn-track {
          height: 52px;
          opacity: 1;
        }
        .vn-track i {
          position: absolute;
          inset: 0;
          background: var(--vnav-track-fill);
          transform-origin: top;
          transform: scaleY(0);
        }
        .vn-label {
          position: absolute;
          right: calc(100% + 18px);
          top: 50%;
          transform: translateY(-50%) translateX(8px);
          white-space: nowrap;
          padding: 8px 14px;
          border-radius: 99px;
          background: var(--vnav-label-bg);
          color: var(--vnav-label-fg);
          font-size: 13px;
          font-weight: 500;
          box-shadow: 0 8px 20px var(--nav-shadow);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.25s, transform 0.35s;
        }
        .vn button:hover .vn-label,
        .vn button:focus-visible .vn-label {
          opacity: 1;
          transform: translateY(-50%) translateX(0);
        }
        @media (max-width: 760px) {
          .vn {
            right: 6px;
            padding: 4px;
            gap: 2px;
          }
          .vn button {
            width: 26px;
            height: 30px;
          }
          .vn button.on {
            height: 70px;
          }
          .vn button.on .vn-track {
            height: 32px;
          }
          .vn-label {
            display: none;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .vn *,
          .vn button {
            transition: none !important;
          }
        }
      `}</style>
      {sections.map((section, idx) => (
        <button
          key={section.id}
          type="button"
          onClick={() => scrollTo(section.id)}
          className={idx === activeIdx ? "on" : ""}
          aria-label={section.label}
          aria-current={idx === activeIdx ? "location" : undefined}
        >
          <span className="vn-label">{section.label}</span>
          <span className="vn-track">
            <i ref={(el) => (tracksRef.current[idx] = el)} />
          </span>
          <span className="vn-num">{String(idx + 1).padStart(2, "0")}</span>
        </button>
      ))}
    </nav>
  );
}
