import type { Metadata } from "next";
import { PolarityMotionShell } from "@/components/motion/MotionEngine";
import { ProjectIndex } from "@/components/ProjectIndex";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const hasSiteUrl = Boolean(process.env.SITE_URL);

export const metadata: Metadata = {
  title: "Projects & Case Studies — Sachintha Wijekoon",
  description:
    "Seven agency, machine-learning, analytics, and software-engineering projects by Sachintha Wijekoon.",
  alternates: hasSiteUrl ? { canonical: "/work" } : undefined,
  openGraph: {
    title: "Projects & Case Studies — Sachintha Wijekoon",
    description:
      "Six machine-learning, analytics, and software-engineering projects by Sachintha Wijekoon.",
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
          {/* Warm Moving-Gradient Editorial Page Header */}
          <header
            data-reveal-scope
            data-reveal-hero
            className="relative mb-10 overflow-hidden rounded-[26px] border border-black/[0.08] p-6 shadow-[0_24px_60px_-30px_rgba(124,45,18,0.24)] sm:p-10 lg:p-12"
            style={{
              background:
                "linear-gradient(125deg, #FBF4EA 0%, #FCE0C1 42%, #F8B76A 78%, #F38226 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="warm-light-orb pointer-events-none absolute -top-24 -right-16 h-[380px] w-[440px] rounded-full opacity-85 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(234,88,12,0.72) 0%, rgba(251,176,82,0.38) 56%, rgba(251,176,82,0) 80%)",
              }}
            />

            <div className="relative z-10 max-w-2xl">
              <span
                data-reveal-block
                className="id-tag-clipped inline-flex items-center border border-[#09090B]/30 bg-white/45 px-3 py-1 font-mono text-xs font-medium tracking-[0.12em] text-[#09090B] uppercase backdrop-blur-xs"
              >
                PROJECT INDEX · 07 SYSTEMS
              </span>
              <h1
                data-reveal-lines
                className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#09090B] sm:text-5xl"
              >
                Selected work at a glance.
              </h1>
              <p
                data-reveal-lines
                className="mt-3 max-w-xl text-base text-[#241E1C]"
              >
                Scan key metrics and tools below, or open any project for its full
                methodology, SQL/code excerpts, and interactive evaluation data.
              </p>
            </div>
          </header>

          <div className="mx-auto max-w-[1240px]">
            <ProjectIndex />
          </div>
        </div>
      </main>

      <SiteFooter />
    </PolarityMotionShell>
  );
}
