"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { Ball } from "@/components/Ball";

/* 404 with a football for a zero. Throw it; it always comes back. */
export function OffsideGame() {
  const reduced = useReducedMotion();
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-[#F2792B] px-6 py-14 text-[#09090B] sm:px-10 sm:py-20">
      <div aria-hidden="true" className="pitch-stripes absolute inset-0" />
      <div className="relative flex flex-col items-center text-center">
        <div
          aria-hidden="true"
          className="flex items-center justify-center text-[38vw] leading-[0.8] font-semibold tracking-[-0.06em] select-none sm:text-[260px]"
        >
          <span>4</span>
          <motion.span
            drag
            dragSnapToOrigin
            dragElastic={0.7}
            dragTransition={{ bounceStiffness: 260, bounceDamping: 9 }}
            initial={reduced ? false : { y: -420, rotate: -200 }}
            animate={{ y: 0, rotate: 0 }}
            whileHover={reduced ? undefined : { rotate: 40, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 130, damping: 9 }}
            className="mx-[0.03em] block h-[0.72em] w-[0.72em] cursor-grab touch-none active:cursor-grabbing"
          >
            <Ball />
          </motion.span>
          <span>4</span>
        </div>
        <h1 className="mt-10 text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
          This page is offside.
        </h1>
        <p className="mt-4 max-w-md text-lg leading-relaxed">
          The link is old or mistyped. Kick the ball around, or head somewhere that exists.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="inline-flex min-h-14 items-center rounded-2xl bg-[#09090B] px-7 text-base font-semibold text-white hover:bg-[#2B2422]">
            Go home
          </Link>
          <Link href="/work" className="inline-flex min-h-14 items-center rounded-2xl bg-white px-7 text-base font-semibold hover:bg-[#FFF1E0]">
            See my projects
          </Link>
        </div>
      </div>
    </div>
  );
}
