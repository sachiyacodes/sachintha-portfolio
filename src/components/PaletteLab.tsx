"use client";

import { useState, type CSSProperties } from "react";

type Tokens = {
  bg: string;
  ink: string;
  surface: string;
  muted: string;
  rule: string;
  accent: string;
  accentSoft: string;
};

type Palette = {
  id: string;
  name: string;
  note: string;
  swatches: string[];
  light: Tokens;
  dark: Tokens;
};

const palettes: Palette[] = [
  {
    id: "fieldnotes",
    name: "Fieldnotes · muted green + rust",
    note: "Current prototype colors",
    swatches: ["#f6f6f2", "#e8ebe6", "#5c6962", "#192320", "#c75f48"],
    light: { bg: "#f6f6f2", ink: "#192320", surface: "#e8ebe6", muted: "#5c6962", rule: "#cad0c9", accent: "#c75f48", accentSoft: "#f0dfd8" },
    dark: { bg: "#121715", ink: "#edeee9", surface: "#1c2420", muted: "#aebbb1", rule: "#364039", accent: "#e9957e", accentSoft: "#3a2925" },
  },
  {
    id: "onyx-rust",
    name: "Onyx + rust",
    note: "Your onyx neutrals with a warm signal",
    swatches: ["#f0f3f4", "#c4cdd4", "#566876", "#151a1e", "#c75f48"],
    light: { bg: "#f0f3f4", ink: "#151a1e", surface: "#e1e6ea", muted: "#566876", rule: "#c4cdd4", accent: "#c75f48", accentSoft: "#f6e5df" },
    dark: { bg: "#0f1215", ink: "#f0f3f4", surface: "#151a1e", muted: "#a6b4bf", rule: "#2b343b", accent: "#e9957e", accentSoft: "#352722" },
  },
  {
    id: "ocean-blue",
    name: "Ocean blue",
    note: "Cool, clear and strongly technical",
    swatches: ["#ebf5fa", "#86c4df", "#369dc9", "#205e79", "#07161c"],
    light: { bg: "#ebf5fa", ink: "#0b1f28", surface: "#d7ebf4", muted: "#205e79", rule: "#aed8ea", accent: "#2b7ea1", accentSoft: "#d7ebf4" },
    dark: { bg: "#07161c", ink: "#ebf5fa", surface: "#0b1f28", muted: "#86c4df", rule: "#153f51", accent: "#86c4df", accentSoft: "#153f51" },
  },
  {
    id: "dark-teal",
    name: "Dark teal",
    note: "Vivid cyan signal over deep teal",
    swatches: ["#e5f9ff", "#99e9ff", "#00c8ff", "#005066", "#001c24"],
    light: { bg: "#e5f9ff", ink: "#002833", surface: "#ccf4ff", muted: "#007899", rule: "#99e9ff", accent: "#007899", accentSoft: "#ccf4ff" },
    dark: { bg: "#001c24", ink: "#e5f9ff", surface: "#002833", muted: "#66deff", rule: "#005066", accent: "#66deff", accentSoft: "#003542" },
  },
  {
    id: "carbon-linen",
    name: "Carbon + linen",
    note: "Quiet monochrome with warm paper tones",
    swatches: ["#1c1c1c", "#5e503f", "#ddd9d0", "#e7e3da", "#f0eee9"],
    light: { bg: "#f0eee9", ink: "#1c1c1c", surface: "#e7e3da", muted: "#5e503f", rule: "#ddd9d0", accent: "#5e503f", accentSoft: "#e7e3da" },
    dark: { bg: "#1c1c1c", ink: "#fafaff", surface: "#2b2926", muted: "#ddd9d0", rule: "#494949", accent: "#a9927d", accentSoft: "#39342f" },
  },
  {
    id: "night-bordeaux",
    name: "Night bordeaux",
    note: "Bordeaux, smoke and dusty taupe",
    swatches: ["#0a0908", "#49111c", "#f2f4f3", "#a9927d", "#5e503f"],
    light: { bg: "#f2f4f3", ink: "#0a0908", surface: "#e7e3da", muted: "#5e503f", rule: "#a9927d", accent: "#49111c", accentSoft: "#e8d9d9" },
    dark: { bg: "#0a0908", ink: "#f2f4f3", surface: "#211719", muted: "#c3ac9a", rule: "#49111c", accent: "#c8939a", accentSoft: "#32151c" },
  },
  {
    id: "verdigris",
    name: "Onyx + graphite + verdigris",
    note: "Green mineral accent with pearl aqua",
    swatches: ["#131515", "#2b2c28", "#339989", "#7de2d1", "#fffafb"],
    light: { bg: "#fffafb", ink: "#131515", surface: "#e5f9f6", muted: "#404747", rule: "#ced2d2", accent: "#339989", accentSoft: "#e5f9f6" },
    dark: { bg: "#131515", ink: "#fffafb", surface: "#2b2c28", muted: "#a3e0d7", rule: "#404747", accent: "#7de2d1", accentSoft: "#143d37" },
  },
];

function tokenStyle(tokens: Tokens): CSSProperties {
  return {
    "--mini-bg": tokens.bg,
    "--mini-ink": tokens.ink,
    "--mini-surface": tokens.surface,
    "--mini-muted": tokens.muted,
    "--mini-rule": tokens.rule,
    "--mini-accent": tokens.accent,
    "--mini-accent-soft": tokens.accentSoft,
  } as CSSProperties;
}

function MiniPage({ tokens, mode }: { tokens: Tokens; mode: "LIGHT" | "DARK" }) {
  return (
    <div className="palette-mini" style={tokenStyle(tokens)}>
      <div className="palette-mini__header"><span>SACHINTHA WIJEKOON<span className="palette-mini__dot">.</span></span><span>{mode} / SW</span></div>
      <div className="palette-mini__body">
        <span className="palette-mini__eyebrow">DATA ↔ SOFTWARE · SELECTED WORK</span>
        <h3>I build systems<br />that make data <em>useful.</em></h3>
        <p>Practical software and analytics, shaped around real work.</p>
        <div className="palette-mini__rule" />
        <div className="palette-mini__project"><span className="palette-mini__number">01</span><span><b>UD Camera</b><small>Retail operations system</small></span><span className="palette-mini__arrow">↗</span></div>
      </div>
    </div>
  );
}

export function PaletteLab() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section className="palette-lab shell" aria-labelledby="palette-title">
      <p className="palette-lab__label">INTERNAL DESIGN CHECK · LOCAL DEVELOPMENT ONLY</p>
      <h1 id="palette-title">Compare the palettes.</h1>
      <p className="palette-lab__intro">Each option previews the same portfolio composition in light and dark. Select a palette to mark it for your review; this page doesn’t change the homepage colors yet.</p>
      <div className="palette-lab__grid">
        {palettes.map((palette) => (
          <article className={`palette-option${selected === palette.id ? " palette-option--selected" : ""}`} key={palette.id}>
            <div className="palette-option__heading">
              <div><span className="palette-option__note">{palette.note}</span><h2>{palette.name}</h2></div>
              <button type="button" onClick={() => setSelected(palette.id)} aria-pressed={selected === palette.id}>
                {selected === palette.id ? "Selected" : "Choose"}
              </button>
            </div>
            <div className="palette-option__swatches" role="img" aria-label={`${palette.name} color swatches`}>
              {palette.swatches.map((color) => <span key={color} title={color} style={{ backgroundColor: color }} />)}
            </div>
            <div className="palette-option__themes">
              <MiniPage tokens={palette.light} mode="LIGHT" />
              <MiniPage tokens={palette.dark} mode="DARK" />
            </div>
          </article>
        ))}
      </div>
      <p className="palette-lab__note">The comparisons are design samples, not final theme tokens. The chosen palette will be applied to the homepage after review.</p>
    </section>
  );
}
