import { ImageResponse } from "next/og";

export const alt = "Sachintha Wijekoon — Data Science, ML & Software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
            alignItems: "center",
            fontSize: 20,
            letterSpacing: 1.8,
            color: "#10B981",
          }}
        >
          <span>SACHINTHA WIJEKOON · KDU</span>
          <span style={{ color: "#A1A1AA" }}>DATA SCIENCE · ML · SOFTWARE</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            Models that survive out-of-time tests — and the software to use them.
          </span>
          <span style={{ fontSize: 26, color: "#A1A1AA", lineHeight: 1.4 }}>
            Walk-forward ML · PostgreSQL &amp; BigQuery Analytics · Full-Stack TypeScript &amp; Python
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
          <span>6,080 EPL matches · 522,504 UCI retail rows · 14 SQL views</span>
          <span style={{ color: "#FAFAFA" }}>sachinthawijekoon.vercel.app</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
