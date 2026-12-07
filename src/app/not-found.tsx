import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { PolarityMotionShell } from "@/components/motion/MotionEngine";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ButtonLink, Card } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "404: Page Not Found — Sachintha Wijekoon",
  description: "The requested route could not be found in Sachintha Wijekoon's portfolio.",
};

export default function NotFound() {
  return (
    <PolarityMotionShell>
      <SiteHeader />
      <main
        id="main-content"
        className="mx-auto flex min-h-[62vh] w-full max-w-[1240px] items-center px-4 py-16 sm:px-6"
      >
        <Card className="w-full max-w-xl p-8">
          <span className="id-tag-clipped inline-flex items-center border border-[#09090B]/25 bg-[#FAF8F7] px-3 py-1 font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
            404 · ROUTE NOT FOUND
          </span>
          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#09090B]">
            This page isn&rsquo;t in the portfolio
          </h1>
          <p className="mt-2.5 text-base text-[#524B4B]">
            Head back to the overview or browse all seven documented engineering case studies.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <ButtonLink href="/" variant="primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back Home</span>
            </ButtonLink>
            <ButtonLink href="/work" variant="secondary">
              <span>All 7 Projects</span>
            </ButtonLink>
          </div>
        </Card>
      </main>
      <SiteFooter />
    </PolarityMotionShell>
  );
}
