import { ImageResponse } from "next/og";
import { caseStudies, caseStudyBySlug } from "@/data/caseStudies";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudyBySlug(slug) ?? caseStudies[0];
  const accent = study.accentHex;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px",
          background: "#09090B",
          color: "#FAFAFA",
          fontFamily: "Segoe UI, Arial, sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: 1.6,
          }}
        >
          <span style={{ color: accent }}>
            CASE STUDY {study.number} · {study.category.toUpperCase()}
          </span>
          <span style={{ color: "#A1A1AA" }}>
            {study.badges.map((b) => b.label.toUpperCase()).join(" · ")}
          </span>
        </div>

        {/* Title & summary */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span
            style={{
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -2.5,
              color: "#FAFAFA",
            }}
          >
            {study.fullTitle}
          </span>
          <span
            style={{
              fontSize: 25,
              color: "#D4D4D8",
              lineHeight: 1.38,
              maxWidth: 1020,
            }}
          >
            {study.summary}
          </span>
        </div>

        {/* Verified evidence row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 22,
          }}
        >
          <div style={{ display: "flex", gap: 42 }}>
            {study.evidence.slice(0, 3).map((ev) => (
              <div
                key={ev.label}
                style={{ display: "flex", flexDirection: "column", gap: 4 }}
              >
                <span style={{ fontSize: 30, fontWeight: 700, color: accent }}>
                  {ev.value}
                </span>
                <span style={{ fontSize: 16, color: "#A1A1AA" }}>
                  {ev.label}
                </span>
              </div>
            ))}
          </div>
          <span style={{ fontSize: 18, color: "#A1A1AA" }}>
            Sachintha Wijekoon
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
