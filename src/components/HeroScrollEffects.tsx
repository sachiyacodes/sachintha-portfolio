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
        hero.dataset.motionReady = "true";
        hero.style.setProperty("--hero-lift", `${-progress * 42}px`);
        hero.style.setProperty("--hero-fade", `${1 - progress * 0.72}`);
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
