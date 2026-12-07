import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Page Not Found | Sachintha Wijekoon",
  description: "The requested page could not be found in Sachintha Wijekoon's portfolio.",
};

export default function NotFound() {
  return (
    <main className="not-found-page">
      <SiteHeader />
      <section className="not-found shell" aria-labelledby="not-found-title">
        <div className="chapter-label"><span>404</span><span className="chapter-label__rule" /><span>MISSING ROUTE</span></div>
        <div className="not-found__body">
          <p className="hero__eyebrow"><span className="eyebrow-dot" /> FIELD NOTES / NOT FOUND</p>
          <h1 id="not-found-title">This page isn&rsquo;t in the <em>archive.</em></h1>
          <p className="not-found__summary">The link may have moved or the project slug doesn&rsquo;t match one of the six documented case studies.</p>
          <div className="hero__links">
            <Link className="text-link" href="/">Return home <span className="arrow" aria-hidden="true">→</span></Link>
            <Link className="text-link text-link--quiet" href="/work">Browse all projects <span className="arrow" aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
