import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import type { ProjectBadge } from "@/data/projects";

/* ---------- Badge (Crisp Single-Line Architectural Tag — No Clip-Path Border Slicing!) ---------- */
export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: ProjectBadge["tone"];
  children: ReactNode;
}) {
  const diamond =
    tone === "success"
      ? "bg-emerald-600 [.u-theme-dark_&]:bg-emerald-400"
      : tone === "warn"
        ? "bg-[#EA580C] [.u-theme-dark_&]:bg-[#FB923C]"
        : "bg-[#6B6260] [.u-theme-dark_&]:bg-zinc-400";

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-black/12 bg-[#FAF8F7] px-2 py-0.5 font-mono text-[10.5px] leading-4 font-medium tracking-[0.08em] whitespace-nowrap text-[#272220] uppercase [.u-theme-dark_&]:border-white/15 [.u-theme-dark_&]:bg-white/[0.06] [.u-theme-dark_&]:text-zinc-200">
      <span
        className={`inline-block h-1.5 w-1.5 shrink-0 rotate-45 ${diamond}`}
        aria-hidden="true"
      />
      <span className="inline-flex items-center gap-1">{children}</span>
    </span>
  );
}

/* ---------- Chip ---------- */
export function Chip({
  children,
  active = false,
}: {
  children: ReactNode;
  active?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-xs leading-none font-medium transition-colors ${
        active
          ? "border-[#EA580C]/55 bg-[#EA580C]/12 text-[#9A3412] [.u-theme-dark_&]:text-amber-200"
          : "border-black/10 bg-[#F5F3F2] text-[#453F3D] [.u-theme-dark_&]:border-white/12 [.u-theme-dark_&]:bg-white/[0.06] [.u-theme-dark_&]:text-zinc-300"
      }`}
    >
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

/* ---------- Section ---------- */
export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title && headingId ? headingId : undefined}
      className={`mx-auto w-full max-w-[1240px] px-4 py-14 sm:px-6 md:py-20 ${className}`}
    >
      {(eyebrow || title || description) && (
        <div className="mb-8 max-w-2xl md:mb-10">
          {eyebrow && (
            <p className="mb-2.5 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-[#C2410C] uppercase">
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#EA580C]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
          )}
          {title && (
            <h2
              id={headingId}
              className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl"
              style={{ color: "var(--theme-text)" }}
            >
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-2.5 text-base" style={{ color: "var(--theme-muted)" }}>
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
