"use client";

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-48px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Identia-inspired cursor-tracked radial spotlight wrapper (zero React state re-renders on pointermove) */
export function SpotlightCard({
  children,
  className = "",
  interactive = true,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`tech-card spotlight-surface ${interactive ? "tech-card--interactive" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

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
