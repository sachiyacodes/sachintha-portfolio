import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function ContactOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background:
            "linear-gradient(128deg, #FBF4EA 0%, #FCE0C1 36%, #F8B76A 70%, #EA580C 100%)",
          color: "#09090B",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: "20px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          <span>SACHINTHA WIJEKOON · CONTACT</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              maxWidth: "920px",
            }}
          >
            Start a conversation about a role, dataset, or system.
          </div>
          <div style={{ fontSize: "26px", color: "#272220" }}>
            Data Science · Machine Learning · Analytics &amp; Software Engineering
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "22px",
            fontWeight: 600,
          }}
        >
          <span>sachiyaonyt@gmail.com</span>
          <span>Kandy, Sri Lanka</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
