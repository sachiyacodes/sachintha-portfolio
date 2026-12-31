import type { Metadata } from "next";
import { PolarityMotionShell } from "@/components/motion/MotionEngine";
import { ProjectIndex } from "@/components/ProjectIndex";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const hasSiteUrl = Boolean(process.env.SITE_URL);

export const metadata: Metadata = {
  title: "Projects & Case Studies — Sachintha Wijekoon",
  description:
    "Nine machine learning, data and software projects by Sachintha Wijekoon.",
  alternates: hasSiteUrl ? { canonical: "/work" } : undefined,
  openGraph: {
    title: "Projects & Case Studies — Sachintha Wijekoon",
    description:
      "Nine machine learning, data and software projects by Sachintha Wijekoon.",
    url: hasSiteUrl ? "/work" : undefined,
    type: "website",
  },
};

export default function WorkPage() {
  return (
    <PolarityMotionShell>
      <SiteHeader />

      <main id="main-content" className="px-3 pt-4 pb-16 sm:px-6 sm:pt-5">
        <div className="mx-auto w-full max-w-[1280px]">
          <header data-reveal-scope data-reveal-hero className="px-1 pt-12 pb-10 text-[#09090B] sm:pt-20 sm:pb-14">
            <h1
              data-reveal-lines
              className="text-[3.25rem] leading-[0.96] font-semibold tracking-[-0.05em] text-balance sm:text-8xl lg:text-[8rem]"
            >
              Nine projects.
            </h1>
            <p data-reveal-block className="mt-6 max-w-lg text-lg leading-relaxed">
              Each one has the story, the results, the code where I can share it, and what it still doesn&apos;t do.
            </p>
          </header>

          <div>
            <ProjectIndex />
          </div>
        </div>
      </main>

      <SiteFooter />
    </PolarityMotionShell>
  );
}
