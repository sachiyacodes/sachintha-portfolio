import { LogoMark } from "@/components/BrandSignature";

export default function Loading() {
  return (
    <div role="status" className="page-theme-shell flex min-h-screen items-center justify-center">
      <span className="sr-only">Loading</span>
      <LogoMark className="logo-loader h-16 w-auto" />
    </div>
  );
}
