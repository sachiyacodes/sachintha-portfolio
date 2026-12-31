/* The logo: an S made of ten data dots, one of them orange */
const ROWS = ["0111", "1000", "0110", "0001", "1110"];

export const LOGO_VIEWBOX = "9 -1 82 102";
export const LOGO_ORANGE = "#F2792B";
export const LOGO_DOTS = ROWS.flatMap((row, y) =>
  Array.from(row).flatMap((on, x) => (on === "1" ? [{ id: `${x}-${y}`, cx: 20 + x * 20, cy: 10 + y * 20, accent: x === 3 && y === 0 }] : [])),
);

export function LogoMark({ className = "", ink = "currentColor", accent = LOGO_ORANGE }: { className?: string; ink?: string; accent?: string }) {
  return (
    <svg aria-hidden="true" viewBox={LOGO_VIEWBOX} className={`logo-mark overflow-visible ${className}`}>
      {LOGO_DOTS.map((dot, i) => (
        <circle key={dot.id} cx={dot.cx} cy={dot.cy} r="9.8" fill={dot.accent ? accent : ink} style={{ animationDelay: `${i * 35}ms` }} />
      ))}
    </svg>
  );
}

export function BrandSignature({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand-signature inline-flex items-center gap-3">
      <LogoMark className={`${compact ? "h-7" : "h-9"} w-auto shrink-0`} />
      <span className="inline-flex items-baseline gap-1.5 text-base tracking-[-0.025em]">
        <span className="font-semibold">Sachintha</span>
        <span className={`${compact ? "hidden sm:inline" : ""} opacity-65`}>Wijekoon</span>
      </span>
    </span>
  );
}
