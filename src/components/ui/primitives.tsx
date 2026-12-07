import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import type { ProjectBadge } from "@/data/projects";

/* ---------- Badge ---------- */
export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: ProjectBadge["tone"];
  children: ReactNode;
}) {
  const styles =
    tone === "success"
      ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
      : tone === "warn"
        ? "border-amber-400/25 bg-amber-400/10 text-amber-300"
        : "border-white/12 bg-white/[0.04] text-zinc-300";

  const dot =
    tone === "success"
      ? "bg-emerald-400"
      : tone === "warn"
        ? "bg-amber-400"
        : "bg-zinc-400";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-sm leading-5 font-medium ${styles}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
      {children}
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
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-sm leading-none transition-colors ${
        active
          ? "border-amber-400/55 bg-amber-400/14 text-amber-200"
          : "border-white/10 bg-surface-2/80 text-text-muted"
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

/* ---------- Button / Action Link ---------- */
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
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors";
  const variants = {
    primary:
      "bg-white text-black font-semibold shadow-[0_0_24px_-6px_rgba(255,255,255,0.45)] hover:bg-amber-200 hover:shadow-[0_0_28px_-4px_rgba(251,191,36,0.55)]",
    secondary:
      "border border-white/15 bg-surface-2/90 text-text hover:border-amber-400/45 hover:bg-zinc-900",
    ghost:
      "text-text-muted hover:bg-white/[0.05] hover:text-text",
  };

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={`${base} ${variants[variant]} ${className}`}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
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
      className={`mx-auto w-full max-w-[1200px] px-4 py-14 sm:px-6 md:py-20 ${className}`}
    >
      {(eyebrow || title || description) && (
        <div className="mb-8 max-w-2xl md:mb-10">
          {eyebrow && (
            <p className="mb-2.5 inline-flex items-center gap-2 font-mono text-sm tracking-wider text-amber-300 uppercase">
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-amber-400" aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
          )}
          {title && (
            <h2
              id={headingId}
              className="text-2xl font-bold tracking-tight text-text sm:text-3xl"
            >
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-2.5 text-base text-text-muted">
              {description}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
