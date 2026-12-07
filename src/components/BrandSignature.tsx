type BrandMarkProps = {
  /** Show the clean two-tone wordmark beside the hexagonal SW emblem */
  withWordmark?: boolean;
  /** Compact header variant vs full footer variant */
  compact?: boolean;
};

/**
 * Custom Geometric Hexagonal `SW` Brand Signature:
 * Replaces the Identia-derived `iD` logo + plain all-caps `SACHINTHA` with an original
 * double-walled hexagonal `SW` monogram + editorial two-tone `Sachintha Wijekoon` lockup.
 */
export function BrandSignature({
  withWordmark = true,
  compact = false,
}: BrandMarkProps) {
  return (
    <span className="group/brand inline-flex items-center gap-2.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className={`${
          compact ? "h-7 w-7" : "h-8 w-8"
        } shrink-0 overflow-visible transition-transform duration-300 ease-out group-hover/brand:scale-[1.04]`}
      >
        {/* Outer architectural hexagon */}
        <polygon
          points="18,2 32,10 32,26 18,34 4,26 4,10"
          fill="currentColor"
          fillOpacity="0.06"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1.25"
        />
        {/* Warm orange precision corner vertex */}
        <polygon
          points="18,2 25,6 18,10 11,6"
          fill="#EA580C"
          className="transition-transform duration-300 origin-center group-hover/brand:scale-105"
        />
        {/* Crisp geometric S + W interlocking strokes */}
        <path
          d="M15.2 13.5 H11.2 C9.9 13.5 9.2 14.3 9.2 15.3 C9.2 16.3 9.9 16.9 11.3 17.2 L13.4 17.7 C15 18.1 15.8 18.9 15.8 20.2 C15.8 21.7 14.6 22.6 12.7 22.6 H8.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.4 13.6 L20.1 22.5 L22.6 16.8 L25.1 22.5 L26.9 13.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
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
