import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudies";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.SITE_URL;
  if (!siteUrl) return [];

  const base = new URL(siteUrl);
  const routes = [
    "/",
    "/work",
    "/resume",
    "/contact",
    ...caseStudies.map(({ slug }) => `/work/${slug}`),
  ];
  return routes.map((route) => ({
    url: new URL(route, base).toString(),
    changeFrequency: "monthly",
    priority:
      route === "/"
        ? 1
        : route === "/work" || route === "/resume" || route === "/contact"
          ? 0.8
          : 0.6,
  }));
}
