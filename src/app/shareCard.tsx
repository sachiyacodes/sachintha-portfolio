import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_DOTS, LOGO_ORANGE, LOGO_VIEWBOX } from "@/components/BrandSignature";

export const shareSize = { width: 1200, height: 630 };

/* The picture shown when a page is shared on LinkedIn, WhatsApp and so on */
export async function shareCard({
  title,
  line,
  background = "#F2792B",
  dark = false,
}: {
  title: string;
  line: string;
  background?: string;
  dark?: boolean;
}) {
  const fonts = path.join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans");
  const [semibold, regular] = await Promise.all([
    readFile(path.join(fonts, "Geist-SemiBold.ttf")),
    readFile(path.join(fonts, "Geist-Regular.ttf")),
  ]);
  const ink = dark ? "#FFFFFF" : "#09090B";
  // Orange disappears on the orange backgrounds, so the odd dot turns white there
  const accent = ["#F2792B", "#F79A45", "#B93A0B"].includes(background) ? (dark ? "#FBC98B" : "#FFFFFF") : dark ? LOGO_ORANGE : "#C2410C";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background,
          color: ink,
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 32, fontWeight: 600 }}>
          <svg aria-hidden="true" viewBox={LOGO_VIEWBOX} width="54" height="67">
            {LOGO_DOTS.map((dot) => (
              <circle key={dot.id} cx={dot.cx} cy={dot.cy} r="9.8" fill={dot.accent ? accent : ink} />
            ))}
          </svg>
          Sachintha Wijekoon
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div style={{ fontSize: title.length > 26 ? 92 : 128, fontWeight: 600, lineHeight: 0.98, letterSpacing: "-0.045em", maxWidth: 1040 }}>
            {title}
          </div>
          <div style={{ fontSize: 38, lineHeight: 1.3, maxWidth: 1056 }}>{line}</div>
        </div>
      </div>
    ),
    {
      ...shareSize,
      fonts: [
        { name: "Geist", data: semibold, weight: 600 },
        { name: "Geist", data: regular, weight: 400 },
      ],
    },
  );
}
