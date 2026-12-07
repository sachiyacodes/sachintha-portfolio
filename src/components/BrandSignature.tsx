type BrandMarkProps = {
  /** Show the clean two-tone wordmark beside your 3-piece S mark */
  withWordmark?: boolean;
  /** Compact header variant vs full footer variant */
  compact?: boolean;
};

/* Exact vector geometry traced directly from your uploaded 3-piece S logo (viewBox 0 0 332 232) */
export const S_LOGO_VIEWBOX = "0 0 332 232";
export const S_LOGO_TOP_PATH =
  "M130.4,1.0 L328.8,1.1 L278.4,49.6 L265.1,60.8 L260.6,62.0 L137.1,62.1 L66.8,127.9 L64.1,128.9 L58.9,125.8 L48.2,114.1 L42.0,99.6 L41.5,90.6 L42.0,79.4 L46.2,67.9 L54.4,55.6 L94.6,17.4 L101.9,12.2 L116.1,5.1 Z";
export const S_LOGO_ORANGE_PATH =
  "M138.8,85.0 L230.2,85.0 L246.9,90.2 L246.8,92.1 L201.4,134.8 L193.1,136.0 L86.1,135.8 L85.6,133.4 L135.6,86.4 Z";
export const S_LOGO_BOTTOM_PATH =
  "M265.4,99.0 L270.4,101.4 L279.6,110.6 L285.9,121.1 L289.0,131.4 L289.0,147.6 L287.9,151.9 L280.8,168.1 L272.9,177.8 L237.4,211.6 L226.1,219.8 L212.9,225.9 L195.6,230.0 L0.3,229.8 L59.6,173.4 L66.1,169.1 L191.9,168.9 L261.6,101.4 Z";

export function BrandSignature({
  withWordmark = true,
  compact = false,
}: BrandMarkProps) {
  return (
    <span className="group/brand inline-flex items-center gap-2.5">
      <svg
        aria-hidden="true"
        viewBox={S_LOGO_VIEWBOX}
        className={`${
          compact ? "h-5" : "h-6"
        } w-auto shrink-0 overflow-visible transition-transform duration-300 ease-out group-hover/brand:scale-[1.04]`}
      >
        <path d={S_LOGO_TOP_PATH} fill="currentColor" />
        <path d={S_LOGO_ORANGE_PATH} fill="#FA7921" />
        <path d={S_LOGO_BOTTOM_PATH} fill="currentColor" />
      </svg>

      {withWordmark && (
        <span className="inline-flex items-baseline gap-1.5 font-sans text-[0.95rem] tracking-[-0.025em]">
          <span className="font-semibold" style={{ color: "inherit" }}>
            Sachintha
          </span>
          <span
            className={`${
              compact ? "hidden sm:inline" : "inline"
            } font-normal opacity-60 transition-opacity duration-200 group-hover/brand:opacity-90`}
          >
            Wijekoon
          </span>
        </span>
      )}
    </span>
  );
}
