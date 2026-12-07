"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "sachintha-loader-v1";
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/* [SRC-VERIFIED] Exact timing constants from __identiaLoader */
const TIMING = {
  leftStart: 150,
  rightStart: 950,
  labelDuration: 650,
  frag1: 1750,
  frag2: 2130,
  frag3: 2510,
  fragDuration: 1000,
  exit: 3750,
  exitDuration: 1000,
  cap: 6000,
};

const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_IN_OUT = "cubic-bezier(0.45, 0, 0.55, 1)";

declare global {
  interface Window {
    __portfolioLoaderDone?: Promise<void>;
    __resolvePortfolioLoader?: () => void;
    __lenisInstance?: { stop?: () => void; start?: () => void };
  }
}

export function ensureLoaderPromise(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (!window.__portfolioLoaderDone) {
    window.__portfolioLoaderDone = new Promise<void>((resolve) => {
      window.__resolvePortfolioLoader = resolve;
    });
  }
  return window.__portfolioLoaderDone;
}

export function SessionPreloader() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const leftRef = useRef<HTMLSpanElement | null>(null);
  const rightRef = useRef<HTMLSpanElement | null>(null);
  const markRef = useRef<SVGSVGElement | null>(null);
  const frag1Ref = useRef<SVGGElement | null>(null);
  const frag2Ref = useRef<SVGPathElement | null>(null);
  const frag3Ref = useRef<SVGPathElement | null>(null);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    ensureLoaderPromise();
    const release = () => {
      window.__resolvePortfolioLoader?.();
    };

    const wrap = wrapRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = true;
    }

    let internalNav = false;
    try {
      internalNav =
        Boolean(document.referrer) &&
        new URL(document.referrer).origin === window.location.origin;
    } catch {
      internalNav = false;
    }

    if (!wrap || seen || internalNav || reduced || typeof wrap.animate !== "function") {
      release();
      setRemoved(true);
      return;
    }

    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }

    window.__lenisInstance?.stop?.();

    const SCROLL_KEYS = new Set([
      " ",
      "PageUp",
      "PageDown",
      "Home",
      "End",
      "ArrowUp",
      "ArrowDown",
    ]);
    const blockScroll = (e: Event) => {
      if (e.type === "keydown" && !SCROLL_KEYS.has((e as KeyboardEvent).key)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    window.addEventListener("wheel", blockScroll, { capture: true, passive: false });
    window.addEventListener("touchmove", blockScroll, { capture: true, passive: false });
    window.addEventListener("keydown", blockScroll, { capture: true });

    const unblockScroll = () => {
      window.removeEventListener("wheel", blockScroll, { capture: true });
      window.removeEventListener("touchmove", blockScroll, { capture: true });
      window.removeEventListener("keydown", blockScroll, { capture: true });
    };

    const decoders = [
      {
        el: leftRef.current,
        text: "RESOLVING",
        start: TIMING.leftStart,
        end: TIMING.leftStart + TIMING.labelDuration,
        done: false,
      },
      {
        el: rightRef.current,
        text: "EVIDENCE",
        start: TIMING.rightStart,
        end: TIMING.rightStart + TIMING.labelDuration,
        done: false,
      },
    ];

    for (const dec of decoders) {
      if (!dec.el) continue;
      dec.el.textContent = "\u00A0".repeat(dec.text.length);
      dec.el.animate(
        [
          { opacity: 0, filter: "blur(4px)" },
          { opacity: 1, filter: "blur(0px)" },
        ],
        {
          duration: TIMING.labelDuration + 200,
          delay: dec.start,
          easing: EASE_OUT,
          fill: "both",
        },
      );
    }

    const t0 = performance.now();

    const tick = () => {
      const elapsed = performance.now() - t0;
      let stillRunning = false;

      for (const dec of decoders) {
        if (!dec.el) continue;
        if (dec.done || elapsed < dec.start) {
          if (!dec.done) stillRunning = true;
          continue;
        }
        const len = dec.text.length;
        const p = Math.min(1, (elapsed - dec.start) / (dec.end - dec.start));
        if (p >= 1) {
          dec.el.textContent = dec.text;
          dec.done = true;
          continue;
        }
        stillRunning = true;

        const locked = Math.floor(p * len);
        let out = "";
        for (let k = 0; k < len; k++) {
          const ch = dec.text[k];
          if (k < locked || ch === " ") out += ch;
          else if (k === locked)
            out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          else out += "\u00A0";
        }
        dec.el.textContent = out;
      }

      if (!stillRunning) {
        window.clearInterval(glyphTimer);
      }
    };
    const glyphTimer = window.setInterval(tick, 70);
    tick();

    // 3-fragment geometric mark assembly: dot -> stem -> D-arch
    const frags = [
      { el: frag1Ref.current, delay: TIMING.frag1 },
      { el: frag2Ref.current, delay: TIMING.frag2 },
      { el: frag3Ref.current, delay: TIMING.frag3 },
    ];
    for (const f of frags) {
      f.el?.animate(
        [
          {
            opacity: 0,
            transform: "translateY(12%) scale(0.94)",
            filter: "blur(6px)",
          },
          { opacity: 1, transform: "none", filter: "blur(0px)" },
        ],
        {
          duration: TIMING.fragDuration,
          delay: f.delay,
          easing: EASE_OUT,
          fill: "both",
        },
      );
    }

    let finished = false;
    const timers: number[] = [];

    const finish = () => {
      if (finished) return;
      finished = true;
      for (const id of timers) window.clearTimeout(id);
      window.clearInterval(glyphTimer);

      for (const dec of decoders) {
        if (dec.el) dec.el.textContent = dec.text;
      }

      // Unlock scroll & hand off to Hero reveal immediately as dissolve starts
      unblockScroll();
      window.__lenisInstance?.start?.();
      release();

      const outOpts: KeyframeAnimationOptions = {
        duration: TIMING.exitDuration * 0.7,
        easing: EASE_IN_OUT,
        fill: "both",
      };
      leftRef.current?.animate(
        [
          { opacity: 1, filter: "blur(0px)" },
          { opacity: 0, filter: "blur(4px)" },
        ],
        outOpts,
      );
      rightRef.current?.animate(
        [
          { opacity: 1, filter: "blur(0px)" },
          { opacity: 0, filter: "blur(4px)" },
        ],
        outOpts,
      );
      markRef.current?.animate(
        [
          { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
          { opacity: 0, transform: "scale(0.97)", filter: "blur(4px)" },
        ],
        outOpts,
      );

      const fade = wrap.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: TIMING.exitDuration,
        delay: 180,
        easing: EASE_IN_OUT,
        fill: "both",
      });

      const cleanup = () => setRemoved(true);
      fade.finished.then(cleanup, cleanup);
    };

    timers.push(window.setTimeout(finish, TIMING.exit));
    timers.push(window.setTimeout(finish, TIMING.cap));

    return () => {
      for (const id of timers) window.clearTimeout(id);
      window.clearInterval(glyphTimer);
      unblockScroll();
      release();
    };
  }, []);

  if (removed) return null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-auto fixed inset-0 z-[120] flex items-center justify-between bg-[#F5F3F2] px-6 sm:px-12"
    >
      <span
        ref={leftRef}
        className="font-mono text-sm tracking-[0.14em] text-[#09090B] uppercase"
      >
        {"\u00A0".repeat(9)}
      </span>

      {/* Central 3-fragment hexagonal SW brand mark assembly */}
      <svg
        ref={markRef}
        aria-hidden="true"
        viewBox="0 0 72 72"
        className="h-16 w-16 overflow-visible text-[#09090B]"
      >
        {/* Fragment 1: outer architectural hexagon + top orange diamond vertex */}
        <g ref={frag1Ref} style={{ opacity: 0 }}>
          <polygon
            points="36,4 64,20 64,52 36,68 8,52 8,20"
            fill="rgba(9,9,11,0.04)"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeWidth="2.2"
          />
          <polygon points="36,4 50,12 36,20 22,12" fill="#EA580C" />
        </g>
        {/* Fragment 2: crisp geometric S monogram stroke */}
        <path
          ref={frag2Ref}
          d="M30.4 27 H22.4 C19.8 27 18.4 28.6 18.4 30.6 C18.4 32.6 19.8 33.8 22.6 34.4 L26.8 35.4 C30 36.2 31.6 37.8 31.6 40.4 C31.6 43.4 29.2 45.2 25.4 45.2 H17.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ opacity: 0 }}
        />
        {/* Fragment 3: crisp geometric W monogram stroke */}
        <path
          ref={frag3Ref}
          d="M36.8 27.2 L40.2 45 L45.2 33.6 L50.2 45 L53.8 27.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ opacity: 0 }}
        />
      </svg>

      <span
        ref={rightRef}
        className="font-mono text-sm tracking-[0.14em] text-[#09090B] uppercase"
      >
        {"\u00A0".repeat(8)}
      </span>
    </div>
  );
}
