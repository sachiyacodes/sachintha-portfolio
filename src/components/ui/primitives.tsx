import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import type { ProjectBadge } from "@/data/projects";

/* ---------- Badge ---------- */
export function Badge({ tone = "neutral", children }: { tone?: ProjectBadge["tone"]; children: ReactNode }) {
  const toneClass =
    tone === "success" ? "bg-[#D3EBDD] text-[#0F4A2C]" : tone === "warn" ? "bg-[#FCE1C4] text-[#7A2E0B]" : "bg-black/[0.07] text-[#272220]";
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm leading-5 font-semibold ${toneClass}`}>{children}</span>
  );
}

/* ---------- Chip ---------- */
export function Chip({ children, active = false }: { children: ReactNode; active?: boolean }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${active ? "bg-[#C2410C] text-white" : "bg-black/[0.06] text-[#272220]"}`}>
      {children}
    </span>
  );
}

/* ---------- Card ---------- */
export function Card({
  children,
  className = "",
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div
      className={`tech-card ${interactive ? "tech-card--interactive" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Unified Editorial Button / Action Link ---------- */
export function ButtonLink({
  href,
  variant = "primary",
  external = false,
  className = "",
  children,
  ...rest
}: {
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const variantClass =
    variant === "primary"
      ? "ed-btn-primary"
      : variant === "secondary"
        ? "ed-btn-secondary"
        : "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors hover:bg-black/[0.06] [.u-theme-dark_&]:hover:bg-white/[0.08]";

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={`${variantClass} ${className}`}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={`${variantClass} ${className}`} {...rest}>
      {children}
    </Link>
  );
}
