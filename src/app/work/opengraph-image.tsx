import { ImageResponse } from "next/og";

export const alt = "Projects & Case Studies — Sachintha Wijekoon";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function WorkOpenGraphImage() {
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
            color: "#10B981",
          }}
        >
          <span>PROJECT INDEX · 06 CASE STUDIES</span>
          <span style={{ color: "#A1A1AA" }}>SACHINTHA WIJEKOON</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2 }}>
            Machine Learning, Analytics Pipelines &amp; Shipping Software
          </span>
          <span style={{ fontSize: 26, color: "#A1A1AA", lineHeight: 1.4 }}>
            Touchline · RetailPulse · UD Camera · CommerceLab · LanDrop · KDU Academic Advisor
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
          <span>Every metric commit-pinned &amp; traceable</span>
          <span style={{ color: "#FAFAFA" }}>sachinthawijekoon.vercel.app/work</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
