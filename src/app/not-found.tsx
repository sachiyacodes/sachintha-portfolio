import type { Metadata } from "next";
import { PolarityMotionShell } from "@/components/motion/MotionEngine";
import { OffsideGame } from "@/components/OffsideGame";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Page not found — Sachintha Wijekoon",
  description: "This page doesn't exist on Sachintha Wijekoon's portfolio.",
};

export default function NotFound() {
  return (
    <PolarityMotionShell>
      <SiteHeader />
      <main id="main-content" className="px-3 pt-4 pb-16 sm:px-6 sm:pt-5">
        <div className="mx-auto w-full max-w-[1280px]">
          <OffsideGame />
        </div>
      </main>
      <SiteFooter />
    </PolarityMotionShell>
  );
}
