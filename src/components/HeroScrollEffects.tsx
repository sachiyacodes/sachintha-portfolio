"use client";

import { useEffect } from "react";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function HeroScrollEffects() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const start = hero.getBoundingClientRect().top + window.scrollY;
        const distance = Math.max(1, hero.offsetHeight * 0.82);
        const progress = clamp((window.scrollY - start) / distance, 0, 1);
        const reveal = clamp((progress - 0.04) / 0.34, 0, 1);

        hero.dataset.motionReady = "true";
        hero.style.setProperty("--hero-lift", `${-progress * 42}px`);
        hero.style.setProperty("--hero-fade", `${1 - progress * 0.72}`);
        hero.style.setProperty("--peek-y", `${(1 - reveal) * 26}px`);
        hero.style.setProperty("--peek-mask", `${(1 - reveal) * 100}%`);
        hero.style.setProperty("--peek-opacity", `${reveal}`);
        hero.style.setProperty("--peek-visibility", reveal > 0.02 ? "visible" : "hidden");
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return null;
}
