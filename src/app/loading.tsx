import { S_LOGO_BOTTOM_PATH, S_LOGO_ORANGE_PATH, S_LOGO_TOP_PATH, S_LOGO_VIEWBOX } from "@/components/BrandSignature";

export default function Loading() {
  return (
    <div role="status" className="page-theme-shell flex min-h-screen items-center justify-center">
      <span className="sr-only">Loading</span>
      <svg aria-hidden="true" viewBox={S_LOGO_VIEWBOX} className="logo-loader h-14 w-auto overflow-visible">
        <path d={S_LOGO_TOP_PATH} fill="#09090B" />
        <path d={S_LOGO_ORANGE_PATH} fill="#FA7921" />
        <path d={S_LOGO_BOTTOM_PATH} fill="#09090B" />
      </svg>
    </div>
  );
}
