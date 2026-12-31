"use client";

import { useEffect, useRef, useState } from "react";
import { LOGO_DOTS, LOGO_ORANGE, LOGO_VIEWBOX } from "@/components/BrandSignature";

const STORAGE_KEY = "sachintha-loader-v1";
const GLYPHS = "abcdefghijklmnopqrstuvwxyz";

/* Short first-visit intro: the logo snaps together, then the page takes over (under 1s) */
const TIMING = {
  leftStart: 0,
  rightStart: 80,
  labelDuration: 320,
  dotStep: 22,
  dotDuration: 480,
  exit: 860,
  exitDuration: 320,
  cap: 1700,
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
        text: "Sachintha",
        start: TIMING.leftStart,
        end: TIMING.leftStart + TIMING.labelDuration,
        done: false,
      },
      {
        el: rightRef.current,
        text: "Wijekoon",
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
    const glyphTimer = window.setInterval(tick, 32);
    tick();

    // Scattered dots gather into the S
    markRef.current?.querySelectorAll("circle").forEach((dot, i) => {
      const angle = i * 2.4;
      const spread = 130 + (i % 3) * 55;
      dot.animate(
        [
          { opacity: 0, transform: `translate(${Math.cos(angle) * spread}px, ${Math.sin(angle) * spread}px) scale(0.4)` },
          { opacity: 1, offset: 0.35 },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: TIMING.dotDuration,
          delay: i * TIMING.dotStep,
          easing: "cubic-bezier(0.3, 1.35, 0.5, 1)",
          fill: "both",
        },
      );
    });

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
        delay: 0,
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
      data-intro
      aria-hidden="true"
      className="pointer-events-auto fixed inset-0 z-[120] flex items-center justify-between bg-[#F5F3F2] px-6 sm:px-12"
    >
      <span
        ref={leftRef}
        className="text-xl font-semibold tracking-[-0.02em] text-[#09090B]"
      >
        {"\u00A0".repeat(9)}
      </span>

      <svg ref={markRef} aria-hidden="true" viewBox={LOGO_VIEWBOX} className="h-20 w-auto overflow-visible">
        {LOGO_DOTS.map((dot) => (
          <circle key={dot.id} cx={dot.cx} cy={dot.cy} r="9.8" fill={dot.accent ? LOGO_ORANGE : "#09090B"} style={{ opacity: 0 }} />
        ))}
      </svg>

      <span
        ref={rightRef}
        className="text-xl font-semibold tracking-[-0.02em] text-[#09090B]"
      >
        {"\u00A0".repeat(8)}
      </span>
    </div>
  );
}
