import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = process.env.SITE_URL;
const siteOrigin = siteUrl ? new URL(siteUrl) : undefined;

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  alternates: siteOrigin ? { canonical: "/" } : undefined,
  title: "Sachintha Wijekoon — Data, Analytics & Software",
  description:
    "Selected work by Sachintha Wijekoon, a data science and business analytics undergraduate building practical software and analytics products.",
  openGraph: {
    title: "Sachintha Wijekoon — Data, Analytics & Software",
    description: "A field journal of data, analytics and software projects.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fffafb" },
    { media: "(prefers-color-scheme: dark)", color: "#131515" },
  ],
};

const themeBootstrap = `(() => {
  try {
    const saved = localStorage.getItem('sw-theme');
    const requested = new URLSearchParams(location.search).get('theme');
    const theme = requested === 'light' || requested === 'dark' ? requested : (saved === 'light' || saved === 'dark' ? saved : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.motion = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'reduced' : 'full';
  } catch (_) {}
})();`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
