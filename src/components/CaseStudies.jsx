"use client";

import { useEffect, useRef, useState } from "react";

const CASE_STUDIES = [
  {
    id: "url-shortener",
    title: "URL Shortener",
    focus: "Fast redirects & expiry",
    line: "Turns long URLs into short links, tracks clicks atomically with $inc, and auto-expires old links via MongoDB TTL indexes.",
    lead: "A minimal MERN service focused on O(log n) redirect lookups, zero lost click counts under concurrency, and automated cleanup without cron jobs.",
    tags: ["Node.js", "Express", "MongoDB", "TTL Index"],
    pdf: "https://github.com/rajveersinh-jadeja/case-study/blob/main/01-url-shortener/01-url-shortener-case-study.pdf",
    code: "https://github.com/rajveersinh-jadeja/case-study/tree/main/01-url-shortener",
    sections: [
      [
        "Problem statement",
        "Naive URL shorteners lose click counts under concurrent redirects due to read-modify-write race conditions and require background cron jobs to purge expired links.",
      ],
      [
        "Backend decisions",
        "Enforced unique short codes at the database level via a MongoDB unique index (mapping E11000 duplicates to HTTP 409) and validated incoming URLs with Node's URL parser to block non-HTTP schemes like javascript: XSS payloads.",
      ],
      [
        "Atomic clicks & TTL",
        "Used findOneAndUpdate with { $inc: { clicks: 1 } } on GET /:code redirects so concurrent clicks execute atomically on the server, paired with an expireAfterSeconds: 0 TTL index on expiresAt.",
      ],
      [
        "Architecture",
        "1 Link model (unique + TTL indexes), 3 REST endpoints (POST /api/shorten, GET /api/links, GET /:code), and a compact React frontend for alias creation and click tracking.",
      ],
    ],
  },
  {
    id: "rate-limited-notes",
    title: "Rate-Limited Notes",
    focus: "Auth & API protection",
    line: "Stateless JWT auth, ownership-scoped deletes to stop IDOR, and a 15-line fixed-window rate limiter.",
    lead: "An authenticated MERN notes API showcasing bcryptjs password hashing, Bearer JWT verification, atomic ownership scoping, and HTTP 429 throttling.",
    tags: ["Express", "JWT", "bcryptjs", "Rate Limiter"],
    pdf: "https://github.com/rajveersinh-jadeja/case-study/blob/main/02-rate-limited-notes-api/02-rate-limited-notes-case-study.pdf",
    code: "https://github.com/rajveersinh-jadeja/case-study/tree/main/02-rate-limited-notes-api",
    sections: [
      [
        "Problem statement",
        "Public auth and write endpoints are vulnerable to brute-force login attempts, request spam, and IDOR (Insecure Direct Object Reference) bugs where callers delete another user's records.",
      ],
      [
        "Auth & IDOR prevention",
        "Hashed passwords with bcryptjs (10 salt rounds), issued 1-day JWT tokens checked by requireAuth middleware, and scoped deletes with both _id and userId (findOneAndDelete({ _id, userId: req.user.id })) in one atomic query.",
      ],
      [
        "Custom rate limiter",
        "Built a zero-dependency 15-line fixed-window Map rate limiter tracking req.user?.id || req.ip and returning HTTP 429 when request count exceeds max within windowMs — ready to swap for Redis INCR + EXPIRE.",
      ],
      [
        "Routes & status codes",
        "2 models (User, Note), 2 middlewares (requireAuth, rateLimit), and 5 endpoints (/register, /login, GET /notes, POST /notes, DELETE /notes/:id) returning strict 401, 409, and 429 errors.",
      ],
    ],
  },
  {
    id: "ticket-reservation",
    title: "Ticket Reservation",
    focus: "Concurrency control",
    line: "Prevents double-selling the last ticket using MongoDB atomic conditional updates and 2-minute timed holds.",
    lead: "A booking backend combining seat stock checks and decrements into a single atomic MongoDB update, with automatic reclamation of expired checkout holds.",
    tags: ["Node.js", "MongoDB", "Atomic $gte", "Timed Holds"],
    pdf: "https://github.com/rajveersinh-jadeja/case-study/blob/main/03-ticket-reservation-api/03-ticket-reservation-case-study.pdf",
    code: "https://github.com/rajveersinh-jadeja/case-study/tree/main/03-ticket-reservation-api",
    sections: [
      [
        "Problem statement",
        "Checking availableSeats > 0 in JavaScript and decrementing in a separate query causes race-condition overselling when two buyers click Book at the exact same millisecond.",
      ],
      [
        "Atomic hold pattern",
        "Combined availability check and decrement into Event.findOneAndUpdate({ _id, availableSeats: { $gte: qty } }, { $inc: { availableSeats: -qty } }). Only the winning request succeeds; competing requests receive HTTP 409.",
      ],
      [
        "Reclaiming expired holds",
        "Creates bookings in a 2-minute 'held' state during checkout. releaseExpiredHolds() atomically flips expired 'held' bookings to 'expired' one at a time so concurrent callers never double-refund seats.",
      ],
      [
        "State machine",
        "Handles held -> confirmed (only while status is 'held' and expiresAt > now) and held -> expired cleanly across Event and Booking models.",
      ],
    ],
  },
  {
    id: "expense-ledger",
    title: "Expense Ledger",
    focus: "Financial math & reporting",
    line: "Exact integer-cent currency math, bounded pagination, and category totals aggregated directly inside MongoDB.",
    lead: "A financial tracking API avoiding IEEE-754 floating-point drift by storing minor currency units and running $group pipelines inside MongoDB.",
    tags: ["MongoDB", "$group Pipeline", "Integer Cents", "Pagination"],
    pdf: "https://github.com/rajveersinh-jadeja/case-study/blob/main/04-expense-ledger-aggregation/04-expense-ledger-case-study.pdf",
    code: "https://github.com/rajveersinh-jadeja/case-study/tree/main/04-expense-ledger-aggregation",
    sections: [
      [
        "Problem statement",
        "Storing currency as floats causes rounding errors (0.1 + 0.2 = 0.30000000000000004), and computing category totals by loading all rows into Node.js breaks down as data grows.",
      ],
      [
        "Integer cents math",
        "Converts inputs into integer minor units (amountCents = Math.round(Number(amount) * 100)) validated as integer >= 1 in Mongoose so ledger sums stay exact.",
      ],
      [
        "Database aggregation",
        "Computes category breakdowns via Expense.aggregate([ $group, $sort ]) inside MongoDB's engine so Node.js receives only compact summary documents.",
      ],
      [
        "Pagination & indexing",
        "Indexes the category field for grouped lookups and caps GET /api/expenses?page&limit at 50 items per page to bound memory and network payloads.",
      ],
    ],
  },
];

export default function CaseStudies() {
  const [activeIndex, setActiveIndex] = useState(null);
  const drawerRef = useRef(null);
  const progressRef = useRef(null);

  const isOpen = activeIndex !== null;
  const activeCase = isOpen ? CASE_STUDIES[activeIndex] : null;
  const nextIndex = isOpen ? (activeIndex + 1) % CASE_STUDIES.length : 0;
  const nextCase = CASE_STUDIES[nextIndex];

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
      if (progressRef.current) {
        progressRef.current.style.width = "0";
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && drawerRef.current) {
      drawerRef.current.scrollTop = 0;
      if (progressRef.current) {
        progressRef.current.style.width = "0%";
      }
    }
  }, [activeIndex, isOpen]);

  const handleCardPointerMove = (e) => {
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    if (!r.width || !r.height) return;
    card.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(4));
    card.style.setProperty("--my", (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(4));
  };

  const handleDrawerScroll = () => {
    const el = drawerRef.current;
    const pg = progressRef.current;
    if (!el || !pg) return;
    const scrollable = Math.max(1, el.scrollHeight - el.clientHeight);
    pg.style.width = `${(el.scrollTop / scrollable) * 100}%`;
  };

  return (
    <section id="cases" className="cs-wrap bg-transparent">
      <style jsx global>{`
        .cs-wrap {
          --e: cubic-bezier(0.7, 0, 0.2, 1);
          max-width: 1240px;
          margin: 0 auto;
          padding: 170px clamp(24px, 5.5vw, 72px) 150px;
        }
        .cs-head {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 14px;
          margin-bottom: 56px;
        }
        .cs-eyebrow {
          font-size: 13px;
          color: var(--fg-muted);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: color 0.3s;
        }
        .cs-eyebrow::before,
        .cs-eyebrow::after {
          content: "";
          width: 24px;
          height: 1px;
          background: currentColor;
        }
        .cs-head h2 {
          font-size: clamp(40px, 6.8vw, 96px);
          font-weight: 900;
          letter-spacing: -0.055em;
          line-height: 0.98;
          color: var(--fg);
          transition: color 0.3s;
        }
        .cs-m {
          color: var(--fg-muted);
          font-size: 16px;
          transition: color 0.3s;
        }
        .cs-m a {
          color: var(--accent);
          font-weight: 500;
          text-decoration: underline;
          text-underline-offset: 4px;
        }
        .cs-list {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          grid-auto-rows: minmax(250px, 24vw);
          gap: 14px;
        }
        .cs-bt {
          position: relative;
          border-radius: 28px;
          overflow: hidden;
          cursor: pointer;
          padding: 26px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          isolation: isolate;
          box-shadow: var(--card-shadow);
          transition: transform 0.6s var(--e), border-color 0.3s;
        }
        .cs-bt:nth-child(1) {
          grid-column: span 4;
          grid-row: span 2;
        }
        .cs-bt:nth-child(2),
        .cs-bt:nth-child(3) {
          grid-column: span 2;
        }
        .cs-bt:nth-child(4) {
          grid-column: span 6;
        }
        .cs-bt:hover {
          transform: scale(0.985);
        }
        .cs-bg {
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
        .cs-bt::after,
        .cs-side::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          mix-blend-mode: overlay;
          opacity: 0.6;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E");
        }
        .cs-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 13px;
          font-weight: 500;
        }
        .cs-top em {
          font-style: normal;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(10, 15, 28, 0.28);
          color: #ffffff;
          backdrop-filter: blur(8px);
          font-size: 12px;
        }
        .cs-bt h3 {
          font-size: clamp(26px, 3.2vw, 44px);
          font-weight: 600;
          letter-spacing: -0.045em;
          line-height: 1.02;
        }
        .cs-bt:nth-child(1) h3 {
          font-size: clamp(38px, 5.8vw, 88px);
          font-weight: 900;
          letter-spacing: -0.055em;
        }
        .cs-bt p {
          margin-top: 10px;
          max-width: 440px;
          line-height: 1.5;
          opacity: 0.82;
          font-size: 15px;
          padding-right: 54px;
        }
        .cs-bt u {
          position: absolute;
          right: 22px;
          bottom: 22px;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #0a0f1c;
          color: #ffffff;
          display: grid;
          place-items: center;
          text-decoration: none;
          font-size: 20px;
          transition: transform 0.5s var(--e);
        }
        .cs-bt:hover u {
          transform: rotate(45deg);
        }
        .c0 {
          --g0: var(--grad-a-0);
          --g1: var(--grad-a-1);
          --g2: var(--grad-a-2);
          color: var(--grad-a-fg);
          border: 1px solid var(--grad-a-border);
        }
        .c1 {
          --g0: var(--grad-b-0);
          --g1: var(--grad-b-1);
          --g2: var(--grad-b-2);
          color: var(--grad-b-fg);
          border: 1px solid var(--grad-b-border);
          box-shadow: var(--card-accent-shadow);
        }
        .c2 {
          --g0: var(--grad-c-0);
          --g1: var(--grad-c-1);
          --g2: var(--grad-c-2);
          color: var(--grad-c-fg);
          border: 1px solid var(--grad-c-border);
        }
        .c3 {
          --g0: var(--grad-d-0);
          --g1: var(--grad-d-1);
          --g2: var(--grad-d-2);
          color: var(--grad-d-fg);
          border: 1px solid var(--grad-d-border);
        }
        .cs-dt {
          position: fixed;
          inset: 0;
          z-index: 100;
          background: var(--bg);
          color: var(--fg);
          overflow-y: auto;
          clip-path: inset(100% 0 0 0);
          visibility: hidden;
          transition: clip-path 0.85s var(--e), visibility 0s 0.85s;
        }
        .cs-dt.open {
          clip-path: inset(0);
          visibility: visible;
          transition: clip-path 0.85s var(--e);
        }
        .cs-pg {
          position: fixed;
          left: 0;
          top: 0;
          height: 3px;
          width: 0;
          background: var(--accent);
          z-index: 110;
        }
        .cs-back {
          position: fixed;
          left: 20px;
          top: calc(18px + env(safe-area-inset-top, 0px));
          z-index: 105;
          background: var(--nav-bg);
          color: var(--nav-fg);
          border: 1px solid var(--nav-border);
          font-size: 13px;
          font-weight: 500;
          padding: 10px 16px;
          border-radius: 999px;
          cursor: pointer;
          box-shadow: 0 8px 24px var(--nav-shadow);
          transition: transform 0.25s var(--e);
        }
        .cs-back:hover {
          transform: translateY(-2px);
        }
        .cs-sp {
          display: grid;
          grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
          gap: 16px;
          padding: 16px;
          align-items: start;
        }
        .cs-side {
          position: sticky;
          top: 16px;
          height: calc(100vh - 32px);
          border-radius: 28px;
          overflow: hidden;
          padding: 26px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          isolation: isolate;
        }
        .cs-side .k {
          margin-top: 44px;
          font-size: 13px;
          font-weight: 500;
          opacity: 0.75;
        }
        .cs-side h1 {
          font-size: clamp(34px, 4.8vw, 76px);
          font-weight: 900;
          letter-spacing: -0.055em;
          line-height: 0.94;
          margin-bottom: 20px;
        }
        .cs-tg {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 22px;
        }
        .cs-tg i {
          font-style: normal;
          font-size: 12px;
          font-weight: 500;
          padding: 5px 11px;
          border: 1px solid currentColor;
          border-radius: 999px;
          opacity: 0.75;
        }
        .cs-links {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .cs-btn {
          display: inline-block;
          font-size: 14px;
          font-weight: 500;
          padding: 14px 24px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.4);
          background: transparent;
          color: inherit;
          transition: 0.3s;
          white-space: nowrap;
        }
        .cs-side.c0 .cs-btn {
          border-color: var(--grad-a-btn-border);
        }
        .cs-side.c2 .cs-btn {
          border-color: var(--grad-c-btn-border);
        }
        .cs-btn.p {
          background: var(--stage-dark-a);
          color: var(--stage-dark-fg) !important;
          border-color: var(--stage-dark-a) !important;
        }
        .cs-story {
          padding: 80px 28px 32px;
          min-width: 0;
        }
        .cs-lead {
          font-size: clamp(20px, 2.4vw, 28px);
          line-height: 1.5;
          color: var(--fg-muted);
          max-width: 780px;
          letter-spacing: -0.02em;
          margin-bottom: 10px;
        }
        .cs-meta {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 24px;
          padding: 28px 0;
          margin: 36px 0 10px;
          border-block: 1px solid var(--border-subtle);
        }
        .cs-meta small {
          display: block;
          color: var(--fg-muted);
          font-size: 12px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .cs-meta span {
          font-weight: 500;
        }
        .cs-sec {
          display: grid;
          grid-template-columns: 1fr;
          gap: 14px;
          padding: 46px 0;
          border-top: 1px solid var(--border-subtle);
        }
        .cs-sec h3 {
          font-size: 14px;
          color: var(--fg-muted);
          font-weight: 500;
        }
        .cs-sec h3 i {
          font-style: normal;
          color: var(--accent);
          margin-right: 8px;
        }
        .cs-sec p {
          font-size: clamp(18px, 1.7vw, 22px);
          line-height: 1.75;
          max-width: 680px;
          color: var(--fg);
        }
        .cs-nx {
          display: block;
          width: 100%;
          border: 0;
          border-radius: 24px;
          margin-top: 50px;
          padding: 56px 20px;
          background: var(--drawer-nx-bg);
          color: var(--stage-dark-fg);
          text-align: center;
          cursor: pointer;
        }
        .cs-nx small {
          opacity: 0.6;
          font-size: 13px;
        }
        .cs-nx div {
          font-size: clamp(28px, 5vw, 72px);
          font-weight: 900;
          letter-spacing: -0.055em;
          margin-top: 10px;
          transition: color 0.3s;
        }
        .cs-nx:hover div {
          color: var(--drawer-nx-hover);
        }

        @media (prefers-reduced-motion: reduce) {
          .cs-dt {
            transition: none;
          }
        }
        @media (max-width: 820px) {
          .cs-wrap {
            padding: 100px 16px 80px;
          }
          .cs-list {
            grid-template-columns: 1fr;
            grid-auto-rows: minmax(240px, auto);
          }
          .cs-bt:nth-child(n) {
            grid-column: auto;
            grid-row: auto;
          }
          .cs-bt {
            min-height: 270px;
          }
          .cs-sp {
            grid-template-columns: 1fr;
            padding: 10px;
          }
          .cs-side {
            position: relative;
            top: 0;
            height: auto;
            min-height: 62vh;
          }
          .cs-story {
            padding: 36px 6px 24px;
          }
        }
      `}</style>

      <div className="cs-head">
        <span className="cs-eyebrow">Deep Dives</span>
        <h2>Case studies</h2>
        <span className="cs-m">
          04 MERN backend case studies · tap to open ·{" "}
          <a
            href="https://github.com/rajveersinh-jadeja/case-study"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub repo ↗
          </a>
        </span>
      </div>

      <div className="cs-list">
        {CASE_STUDIES.map((cs, i) => (
          <div
            key={cs.id}
            role="button"
            tabIndex={0}
            className={`cs-bt c${i}`}
            data-cursor="Open"
            onPointerMove={handleCardPointerMove}
            onClick={() => setActiveIndex(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(i);
              }
            }}
          >
            <div className="cs-bg" />
            <div className="cs-top">
              <span>0{i + 1} / 04</span>
              <em>{cs.tags[0]}</em>
            </div>
            <div>
              <h3>{cs.title}</h3>
              <p>{cs.line}</p>
            </div>
            <u aria-hidden="true">↗</u>
          </div>
        ))}
      </div>

      <div
        ref={drawerRef}
        className={`cs-dt ${isOpen ? "open" : ""}`}
        onScroll={handleDrawerScroll}
        aria-hidden={!isOpen}
      >
        <div ref={progressRef} className="cs-pg" />
        {isOpen && (
          <button
            type="button"
            className="cs-back"
            data-cursor="Back"
            onClick={() => setActiveIndex(null)}
          >
            ← All cases
          </button>
        )}

        {activeCase && (
          <div className="cs-sp">
            <aside className={`cs-side c${activeIndex}`}>
              <div className="cs-bg" />
              <span className="k">Case study 0{activeIndex + 1} / 04</span>
              <div>
                <h1>{activeCase.title}</h1>
                <div className="cs-tg">
                  {activeCase.tags.map((tag) => (
                    <i key={tag}>{tag}</i>
                  ))}
                </div>
                <div className="cs-links">
                  {activeCase.pdf && (
                    <a
                      className="cs-btn p"
                      href={activeCase.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Case Study PDF ↗
                    </a>
                  )}
                  <a
                    className={`cs-btn${activeCase.pdf ? "" : " p"}`}
                    href={activeCase.code}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Code ↗
                  </a>
                </div>
              </div>
            </aside>

            <div className="cs-story">
              <p className="cs-lead">{activeCase.lead}</p>
              <div className="cs-meta">
                <div>
                  <small>Focus</small>
                  <span>{activeCase.focus}</span>
                </div>
                <div>
                  <small>Stack</small>
                  <span>MongoDB · Express · React · Node</span>
                </div>
              </div>

              {activeCase.sections.map(([heading, body], sIdx) => (
                <div key={heading} className="cs-sec">
                  <h3>
                    <i>0{sIdx + 1}</i>
                    {heading}
                  </h3>
                  <p>{body}</p>
                </div>
              ))}

              <button
                type="button"
                className="cs-nx"
                data-cursor="Next"
                onClick={() => setActiveIndex(nextIndex)}
              >
                <small>Next case study</small>
                <div>{nextCase.title} →</div>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
