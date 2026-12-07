import { ImageResponse } from "next/og";

export const alt = "Sachintha Wijekoon — Software, Data & Analytics";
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
          padding: "68px 76px",
          background: "#fffafb",
          color: "#131515",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, fontFamily: "Arial, sans-serif", letterSpacing: 2 }}>
          <span>SACHINTHA WIJEKOON</span>
          <span style={{ color: "#287c70" }}>SOFTWARE / DATA / RESEARCH</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span style={{ fontSize: 92, lineHeight: 1.02 }}>I build software</span>
          <span style={{ fontSize: 106, lineHeight: 1, color: "#287c70", fontStyle: "italic" }}>and data products.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #ced2d2", paddingTop: 22, fontSize: 18, fontFamily: "Arial, sans-serif" }}>
          <span>RETAIL SYSTEMS · ANALYTICS · RESEARCH</span>
          <span>SELECTED WORK / 2026</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
