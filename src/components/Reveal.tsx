"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/* Smooth viewport-triggered integer counter (e.g. "6,080", "522,504", "14") */
export function AnimatedCounter({
  value,
  duration = 1.35,
}: {
  value: string;
  duration?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-24px" });

  // Parse numeric digits (preserving optional prefix/suffix if any)
  const numericTarget = Number(value.replace(/,/g, ""));
  const isNumeric = Number.isFinite(numericTarget) && /^\d[\d,]*$/.test(value);
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    if (!isNumeric || shouldReduceMotion || !isInView) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, numericTarget, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        setDisplay(Math.round(latest).toLocaleString("en-US"));
      },
      onComplete() {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [duration, isInView, isNumeric, numericTarget, shouldReduceMotion, value]);

  return <span ref={ref}>{display}</span>;
}
