"use client";

import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";

export function ProjectMotionLink({
  href,
  children,
  className,
  label,
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  className: string;
  label?: string;
  ariaLabel?: string;
}) {
  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const normalizedX = (x / Math.max(1, bounds.width) - 0.5) * 2;
    const normalizedY = (y / Math.max(1, bounds.height) - 0.5) * 2;
    event.currentTarget.style.setProperty("--pointer-x", `${x}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${y}px`);
    event.currentTarget.style.setProperty("--image-x", `${normalizedX * -4}px`);
    event.currentTarget.style.setProperty("--image-y", `${normalizedY * -4}px`);
  }

  function resetPointer(event: PointerEvent<HTMLAnchorElement>) {
    event.currentTarget.style.setProperty("--image-x", "0px");
    event.currentTarget.style.setProperty("--image-y", "0px");
  }

  return (
    <Link
      href={href}
      className={className}
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      {children}
      {label && <span className="project-motion-link__cursor" aria-hidden="true">{label}</span>}
    </Link>
  );
}
