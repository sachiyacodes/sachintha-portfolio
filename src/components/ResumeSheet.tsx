"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { RESUME_PDF_PATH } from "@/data/resume";

/* The actual one-page PDF, peeking out of the header. Lifts on hover, opens on click. */
export function ResumeSheet() {
  const reduced = useReducedMotion();
  return (
    <motion.a
      href={RESUME_PDF_PATH}
      target="_blank"
      rel="noreferrer"
      aria-label="Open the one-page résumé PDF"
      initial={reduced ? false : { y: 160, rotate: 10 }}
      animate={{ y: 0, rotate: 4 }}
      whileHover={reduced ? undefined : { y: -26, rotate: 1 }}
      transition={{ type: "spring", stiffness: 150, damping: 14 }}
      className="block w-[300px] overflow-hidden rounded-t-lg bg-white shadow-[0_30px_60px_-20px_rgba(90,32,10,0.55)] xl:w-[340px]"
    >
      <Image src="/images/resume-preview.png" alt="" width={794} height={1123} priority sizes="340px" className="h-auto w-full" />
    </motion.a>
  );
}
