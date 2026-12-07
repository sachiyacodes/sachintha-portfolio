import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ButtonLink, Card } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "404: Page Not Found — Sachintha Wijekoon",
  description: "The requested route could not be found in Sachintha Wijekoon's portfolio.",
};

export default function NotFound() {
  return (
    <div className="page-theme-shell u-theme-dark flex min-h-screen flex-col bg-bg text-text">
      <SiteHeader forceDark />
      <main
        id="main-content"
        className="mx-auto flex w-full max-w-[1200px] flex-1 items-center px-4 py-16 sm:px-6"
      >
        <Card className="w-full max-w-xl p-8">
          <p className="font-mono text-sm text-amber-300 uppercase">404 · Route Not Found</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-text">
            This page isn&rsquo;t in the portfolio
          </h1>
          <p className="mt-3 text-base text-text-muted">
            The URL may have changed or doesn&rsquo;t match one of the six documented project case studies.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back home</span>
            </ButtonLink>
            <ButtonLink href="/work" variant="secondary">
              <span>All projects</span>
            </ButtonLink>
          </div>
        </Card>
      </main>
      <SiteFooter />
    </div>
  );
}
