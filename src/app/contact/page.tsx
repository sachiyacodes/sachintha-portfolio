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
          <section aria-label="Contact Sachintha Wijekoon" className="rounded-[28px] bg-[#FBC98B] p-6 pb-6 sm:p-10 lg:p-14">
            <ContactFormCard />
          </section>
        </div>
      </main>

      <SiteFooter />
    </PolarityMotionShell>
  );
}
