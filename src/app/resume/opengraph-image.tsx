import { ImageResponse } from "next/og";

export const alt = "Résumé — Sachintha Wijekoon";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function ResumeOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#09090B",
          color: "#FAFAFA",
          fontFamily: "Segoe UI, Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: 1.8,
            color: "#34D399",
          }}
        >
          <span>TECHNICAL RÉSUMÉ · 1-PAGE ATS PDF</span>
          <span style={{ color: "#A1A1AA" }}>KANDY, SRI LANKA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: -2,
            }}
          >
            Sachintha Wijekoon
          </span>
          <span style={{ fontSize: 30, color: "#E4E4E7", lineHeight: 1.3 }}>
            Data Science, Analytics &amp; Software Engineering — BSc (Hons) @ KDU
          </span>
          <span style={{ fontSize: 24, color: "#A1A1AA", lineHeight: 1.4 }}>
            Python · SQL (PostgreSQL, BigQuery) · scikit-learn · Next.js · TypeScript · C# / .NET
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 24,
            fontSize: 20,
            color: "#A1A1AA",
          }}
        >
          <span>Verified repository evidence &amp; academic credentials</span>
          <span style={{ color: "#FAFAFA" }}>sachinthawijekoon.vercel.app/resume</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
