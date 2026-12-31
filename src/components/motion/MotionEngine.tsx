"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { type ReactNode, useEffect, useRef } from "react";

const VISUAL_PROPS = [
  "color",
  "-webkit-text-fill-color",
  "font-family",
  "font-size",
  "font-weight",
  "font-style",
  "letter-spacing",
  "text-transform",
  "text-decoration-line",
  "text-decoration-color",
];

/* One shared motion language: quick, soft landings, and a small overshoot on buttons */
const MOTION = {
  ease: "power4.out",
  lines: { duration: 0.9, each: 0.07 },
  blocks: { duration: 0.7, each: 0.06, total: 0.45 },
  cards: { duration: 0.85, each: 0.09, total: 0.5, at: 0.05 },
  pops: { duration: 0.7, each: 0.08, total: 0.4, at: 0.3 },
  cascade: 0.18,
  trigger: { section: 0.84, mobile: 0.9 },
};

function findLineBreaks(el: HTMLElement): Array<[Text, number]> {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const breaks: Array<[Text, number]> = [];
  let lastTop: number | null = null;

  for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
    const text = node.data;
    // Measure by word starts instead of every character: identical line-wrap breaks, ~6x less main-thread TBT
    const wordStarts = /\S+/g;
    let match = wordStarts.exec(text);
    while (match !== null) {
      const i = match.index;
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const rect = range.getClientRects()[0];
      if (rect) {
        if (lastTop === null) {
          lastTop = rect.top;
        } else if (rect.top > lastTop + rect.height * 0.5) {
          breaks.push([node, i]);
          lastTop = rect.top;
        }
      }
      match = wordStarts.exec(text);
    }
  }
  return breaks;
}

function pathOfNode(node: Node, root: Node): number[] {
  const path: number[] = [];
  for (let n: Node | null = node; n && n !== root; n = n.parentNode) {
    if (!n.parentNode) break;
    path.unshift(Array.from(n.parentNode.childNodes).indexOf(n as ChildNode));
  }
  return path;
}

function nodeAtPath(root: Node, path: number[]): Node {
  return path.reduce<Node>((n, idx) => n.childNodes[idx] ?? n, root);
}

function freezeInlineVisuals(live: HTMLElement, clone: HTMLElement) {
  const cloneEls = clone.querySelectorAll<HTMLElement>("*");
  live.querySelectorAll<HTMLElement>("*").forEach((el, idx) => {
    const target = cloneEls[idx];
    if (!target) return;
    const cs = window.getComputedStyle(el);
    for (const prop of VISUAL_PROPS) {
      target.style.setProperty(prop, cs.getPropertyValue(prop));
    }
  });
}

function splitElementLines(el: HTMLElement): {
  lines: HTMLDivElement[];
  restore: () => void;
} {
  const rawBreaks = findLineBreaks(el).map(
    ([node, offset]) => [pathOfNode(node, el), offset] as const,
  );
  const work = el.cloneNode(true) as HTMLElement;
  freezeInlineVisuals(el, work);

  const mappedBreaks = rawBreaks.map(
    ([p, offset]) => [nodeAtPath(work, p), offset] as [Node, number],
  );

  const frags: DocumentFragment[] = [];
  for (let k = mappedBreaks.length; k >= 0; k--) {
    const range = document.createRange();
    if (k === 0) range.setStart(work, 0);
    else range.setStart(mappedBreaks[k - 1][0], mappedBreaks[k - 1][1]);

    if (k === mappedBreaks.length) range.setEnd(work, work.childNodes.length);
    else range.setEnd(mappedBreaks[k][0], mappedBreaks[k][1]);

    const chain: Node[] = [];
    let anc: Node | null = range.commonAncestorContainer;
    if (anc.nodeType !== Node.ELEMENT_NODE) anc = anc.parentNode;
    for (let n = anc; n && n !== work; n = n.parentNode) chain.push(n);

    let frag = range.extractContents();
    for (const n of chain) {
      const shell = n.cloneNode(false);
      shell.appendChild(frag);
      frag = document.createDocumentFragment();
      frag.appendChild(shell);
    }
    frags.unshift(frag);
  }

  work.textContent = "";
  const lines = frags.map((frag) => {
    for (const br of frag.querySelectorAll("br")) {
      br.remove();
    }
    // Strip empty interactive wrappers (e.g. <a>) left at line-split boundaries so axe link-name never sees an empty tab stop
    for (const emptyLink of frag.querySelectorAll("a")) {
      if (!emptyLink.textContent?.trim()) {
        emptyLink.remove();
      }
    }
    const line = document.createElement("div");
    line.className = "reveal_line";
    line.appendChild(frag);
    work.appendChild(line);
    return line;
  });

  const originals = Array.from(el.childNodes);
  el.replaceChildren(...Array.from(work.childNodes));
  return {
    lines,
    restore: () => el.replaceChildren(...originals),
  };
}

function cappedStagger(count: number, maxEach: number, maxTotal: number): number {
  return Math.min(maxEach, maxTotal / Math.max(count, 1));
}

export function PolarityMotionShell({
  children,
  initialDark = false,
}: {
  children: ReactNode;
  initialDark?: boolean;
}) {
  const shellRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shell = shellRef.current;

    // 1. Lenis Smooth Scroll synced directly to gsap.ticker [SRC-VERIFIED]
    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        virtualScroll: ({ deltaX, deltaY }) => Math.abs(deltaX) <= Math.abs(deltaY),
      });
      window.__lenisInstance = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    // Smooth anchor jumps when Lenis is active
    const handleAnchorClick = (e: MouseEvent) => {
      if (!lenis) return;
      const anchor = (e.target as HTMLElement | null)?.closest?.("a[href*='#']") as
        | HTMLAnchorElement
        | null;
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const target = document.querySelector<HTMLElement>(url.hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -72, duration: 1.05 });
      window.history.pushState(null, "", url.hash);
    };
    document.addEventListener("click", handleAnchorClick);

    // Magnetic buttons: lean towards the pointer, spring back on leave
    const magnetCleanups: Array<() => void> = [];
    if (shell && !reduced && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      shell.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          gsap.to(el, {
            x: (e.clientX - r.left - r.width / 2) * 0.22,
            y: (e.clientY - r.top - r.height / 2) * 0.3,
            duration: 0.35,
            ease: "power3.out",
            overwrite: "auto",
          });
        };
        const leave = () =>
          gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        magnetCleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
          gsap.killTweensOf(el);
          gsap.set(el, { clearProps: "transform" });
        });
      });
    }

    // 2. Whole-page CSS @property Polarity Cross-Fade Triggers (0.55s ease-in-out)
    const polarityTriggers: ScrollTrigger[] = [];
    if (shell) {
      const darkSections = shell.querySelectorAll<HTMLElement>("[data-theme-dark]");
      darkSections.forEach((sec) => {
        polarityTriggers.push(
          ScrollTrigger.create({
            trigger: sec,
            start: "top 52%",
            end: "bottom 48%",
            onEnter: () => shell.classList.add("u-theme-dark"),
            onEnterBack: () => shell.classList.add("u-theme-dark"),
            onLeave: () => shell.classList.remove("u-theme-dark"),
            onLeaveBack: () => shell.classList.remove("u-theme-dark"),
          }),
        );
      });
    }

    // 3. Rendered-line & staggered section reveal engine [SRC-VERIFIED]
    let alive = true;
    const liveSplits = new Set<{ restore: () => void; element: HTMLElement }>();
    const revealTriggers: ScrollTrigger[] = [];

    if (!reduced && shell) {
      document.documentElement.classList.add("anim-ready");

      const readyPromise = Promise.all([
        document.fonts?.ready ?? Promise.resolve(),
        // Only the homepage has an intro. Elsewhere there is nothing to wait for.
        window.__portfolioLoaderDone ?? Promise.resolve(),
      ]).then(
        () =>
          new Promise<void>((r) =>
            window.requestAnimationFrame(() => window.requestAnimationFrame(() => r())),
          ),
      );

      readyPromise.then(() => {
        if (!alive || !shell) return;

        const isDesktop = window.matchMedia("(min-width: 992px)").matches;
        const triggerRatio = isDesktop ? MOTION.trigger.section : MOTION.trigger.mobile;
        const startExpr = `clamp(top ${triggerRatio * 100}%)`;
        const isInInitialView = (el: HTMLElement) =>
          el.getBoundingClientRect().top < window.innerHeight * triggerRatio;

        const revealScope = (scope: HTMLElement, delay: number) => {
          if (scope.hasAttribute("data-reveal-done")) return;

          const localSplits: Array<{ restore: () => void; element: HTMLElement }> = [];
          const touched: HTMLElement[] = [];
          const tl = gsap.timeline({
            defaults: { ease: MOTION.ease },
            delay,
            onComplete: () => {
              scope.setAttribute("data-reveal-done", "");
              for (const sp of localSplits) {
                sp.restore();
                liveSplits.delete(sp);
              }
              if (touched.length) {
                gsap.set(touched, { clearProps: "opacity,transform,willChange" });
              }
              scope.dispatchEvent(new CustomEvent("portfolio:revealed"));
            },
          });

          const lineTargets = Array.from(
            scope.querySelectorAll<HTMLElement>("[data-reveal-lines]"),
          );
          lineTargets.forEach((el, idx) => {
            const pos = idx === 0 ? 0 : "<15%";
            if (!el.getClientRects().length) {
              gsap.set(el, { opacity: 0, y: 14 });
              tl.to(el, { opacity: 1, y: 0, duration: MOTION.lines.duration }, pos);
              touched.push(el);
              return;
            }
            const split = splitElementLines(el);
            const entry = { element: el, restore: split.restore };
            localSplits.push(entry);
            liveSplits.add(entry);
            gsap.set(split.lines, { opacity: 0, y: 28 });
            tl.to(
              split.lines,
              {
                opacity: 1,
                y: 0,
                duration: MOTION.lines.duration,
                stagger: { each: MOTION.lines.each },
              },
              pos,
            );
            touched.push(el);
          });

          const blocks = Array.from(
            scope.querySelectorAll<HTMLElement>("[data-reveal-block]"),
          );
          if (blocks.length) {
            gsap.set(blocks, { opacity: 0, y: 14 });
            tl.to(
              blocks,
              {
                opacity: 1,
                y: 0,
                duration: MOTION.blocks.duration,
                stagger: {
                  each: cappedStagger(blocks.length, MOTION.blocks.each, MOTION.blocks.total),
                },
              },
              lineTargets.length ? "<20%" : 0,
            );
            touched.push(...blocks);
          }

          const cards = Array.from(
            scope.querySelectorAll<HTMLElement>("[data-reveal-card]"),
          );
          if (cards.length) {
            gsap.set(cards, { opacity: 0, y: 44 });
            tl.to(
              cards,
              {
                opacity: 1,
                y: 0,
                duration: MOTION.cards.duration,
                stagger: {
                  each: cappedStagger(cards.length, MOTION.cards.each, MOTION.cards.total),
                },
              },
              MOTION.cards.at,
            );
            touched.push(...cards);
          }

          const pops = Array.from(scope.querySelectorAll<HTMLElement>("[data-reveal-pop]"));
          if (pops.length) {
            gsap.set(pops, { opacity: 0, scale: 0.9, y: 14 });
            tl.to(
              pops,
              {
                opacity: 1,
                scale: 1,
                y: 0,
                ease: "back.out(1.8)",
                duration: MOTION.pops.duration,
                stagger: {
                  each: cappedStagger(pops.length, MOTION.pops.each, MOTION.pops.total),
                },
              },
              MOTION.pops.at,
            );
            touched.push(...pops);
          }
        };

        let loadDelay = 0.08;
        const scopes = Array.from(
          shell.querySelectorAll<HTMLElement>("[data-reveal-scope]"),
        );
        scopes.forEach((scope) => {
          const isHero = scope.hasAttribute("data-reveal-hero");
          if (isHero || isInInitialView(scope)) {
            revealScope(scope, loadDelay);
            if (scope.getBoundingClientRect().bottom > 0) loadDelay += MOTION.cascade;
          } else {
            revealTriggers.push(
              ScrollTrigger.create({
                trigger: scope,
                start: startExpr,
                once: true,
                onEnter: () => {
                  if (alive) revealScope(scope, 0);
                },
              }),
            );
          }
        });

        ScrollTrigger.refresh();
      });
    }

    // Debounced height observer for lazy media
    let lastHeight = 0;
    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - lastHeight) < 3) return;
      lastHeight = h;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    });
    ro.observe(document.body);

    return () => {
      alive = false;
      for (const fn of magnetCleanups) fn();
      ro.disconnect();
      window.clearTimeout(resizeTimer);
      document.removeEventListener("click", handleAnchorClick);
      document.documentElement.classList.remove("anim-ready");
      for (const sp of liveSplits) {
        sp.restore();
        gsap.set(sp.element, { clearProps: "opacity,transform" });
      }
      for (const t of polarityTriggers) t.kill();
      for (const t of revealTriggers) t.kill();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      window.__lenisInstance = undefined;
    };
  }, []);

  return (
    <div
      ref={shellRef}
      className={`page-theme-shell min-h-screen ${initialDark ? "u-theme-dark" : ""}`}
    >
      {children}
    </div>
  );
}
