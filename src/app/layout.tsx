import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = process.env.SITE_URL;
const siteOrigin = siteUrl ? new URL(siteUrl) : undefined;

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: "Sachintha Wijekoon — Data Science, ML & Software",
  description:
    "Data science undergraduate at KDU and founder of 94X. I build data pipelines, machine learning models and web apps, and I'm open to internships.",
  openGraph: {
    title: "Sachintha Wijekoon — Data Science, ML & Software",
    description:
      "Data pipelines, machine learning models and web apps by a data science undergraduate in Sri Lanka.",
    type: "website",
    siteName: "Sachintha Wijekoon",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#F5F3F2",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="bg-[#F5F3F2] text-[#09090B] antialiased selection:bg-orange-500/25">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-xl focus:bg-[#09090B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        {/* Without JavaScript, skip the intro and show everything in its finished state */}
        <noscript>
          <style>{"[data-intro]{display:none!important}.hero-sentence .sentence-text,.hero-chip{transform:none!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
