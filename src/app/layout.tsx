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
    "Data Science & Business Analytics undergraduate at KDU building out-of-time ML models, reproducible analytics pipelines, and shipping web & desktop software.",
  openGraph: {
    title: "Sachintha Wijekoon — Data Science, ML & Software",
    description:
      "Walk-forward ML evaluation, PostgreSQL & BigQuery analytics pipelines, and transactional full-stack software.",
    type: "website",
    siteName: "Sachintha Wijekoon",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
    >
      <body className="bg-bg text-text antialiased selection:bg-amber-400/30 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-surface-2 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-text"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
