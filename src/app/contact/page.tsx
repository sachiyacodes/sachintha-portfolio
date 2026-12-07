import type { Metadata } from "next";
import { ContactFormCard } from "@/components/ContactFormCard";
import { PolarityMotionShell } from "@/components/motion/MotionEngine";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const hasSiteUrl = Boolean(process.env.SITE_URL);

export const metadata: Metadata = {
  title: "Contact — Sachintha Wijekoon",
  description:
    "Get in touch with Sachintha Wijekoon about Data Science, Machine Learning, Analytics Engineering, or Full-Stack Software roles and projects.",
  alternates: hasSiteUrl ? { canonical: "/contact" } : undefined,
  openGraph: {
    title: "Contact — Sachintha Wijekoon",
    description:
      "Start a conversation about a Data Science, Analytics, or Software Engineering role or project.",
    url: hasSiteUrl ? "/contact" : undefined,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <PolarityMotionShell>
      <SiteHeader />

      <main id="main-content" className="px-3 pt-4 pb-10 sm:px-6 sm:pt-5 sm:pb-14">
        <div className="mx-auto w-full max-w-[1280px]">
          <section
            aria-label="Contact Sachintha Wijekoon"
            className="relative overflow-hidden rounded-[28px] border border-black/[0.08] p-6 shadow-[0_28px_72px_-32px_rgba(124,45,18,0.28)] sm:p-10 lg:p-14"
            style={{
              background:
                "linear-gradient(125deg, #FBF4EA 0%, #FCE0C1 36%, #F8B76A 70%, #F27D22 100%)",
            }}
          >
            {/* Moving Warm Cream/Peach/Orange Atmospheric Light Orbs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div
                className="warm-light-orb absolute -top-20 -right-16 h-[520px] w-[580px] rounded-full opacity-85 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(234,88,12,0.75) 0%, rgba(251,176,82,0.4) 54%, rgba(251,176,82,0) 78%)",
                }}
              />
              <div
                className="warm-light-orb absolute bottom-[-15%] left-[12%] h-[460px] w-[520px] rounded-full opacity-85 blur-3xl"
                style={{
                  animationDelay: "-4.2s",
                  background:
                    "radial-gradient(circle, rgba(255,246,232,0.92) 0%, rgba(253,214,170,0.45) 56%, rgba(253,214,170,0) 80%)",
                }}
              />
            </div>

            <div className="relative z-10">
              <ContactFormCard />
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </PolarityMotionShell>
  );
}
