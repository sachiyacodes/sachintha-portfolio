export function Ball() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-full w-full">
      <circle cx="24" cy="24" r="22" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
      <path d="M24 15 L32.5 21.2 L29.3 31.2 H18.7 L15.5 21.2 Z" fill="#09090B" />
      <path
        d="M24 15 V3 M32.5 21.2 L44 17.5 M29.3 31.2 L36.5 41 M18.7 31.2 L11.5 41 M15.5 21.2 L4 17.5"
        stroke="#09090B"
        strokeWidth="2.5"
      />
    </svg>
  );
}
