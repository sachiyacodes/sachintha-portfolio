import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-mono",
});

const siteUrl = process.env.SITE_URL;
const siteOrigin = siteUrl ? new URL(siteUrl) : undefined;

export const metadata: Metadata = {
  metadataBase: siteOrigin,
  title: "Sachintha Wijekoon | Software, Data & Analytics",
  description:
    "Data Science & Business Analytics undergraduate building retail software, reproducible analytics and historical prediction tools with TypeScript, Python and SQL.",
  openGraph: {
    title: "Sachintha Wijekoon | Software, Data & Analytics",
    description: "Full-stack retail systems, reproducible analytics and historical prediction projects.",
    type: "website",
    siteName: "Sachintha Wijekoon",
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
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
