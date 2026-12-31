"use client";

import * as Dialog from "@radix-ui/react-dialog";
import gsap from "gsap";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandSignature } from "@/components/BrandSignature";

const LINKS = [
  { label: "Projects", href: "/work" },
  { label: "Beat my model", href: "/#play" },
  { label: "How I work", href: "/#disciplines" },
  { label: "Résumé", href: "/resume" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const headerRef = useRef<HTMLElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  // Tucks away when scrolling down, comes back when scrolling up
  useEffect(() => {
    const header = headerRef.current;
    if (!header || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = window.scrollY;
    let hidden = false;
    const slide = (hide: boolean) => {
      hidden = hide;
      gsap.to(header, { yPercent: hide ? -115 : 0, duration: 0.5, ease: "power3.out", overwrite: "auto" });
    };
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last;
      if (y <= header.offsetHeight || mobileOpen) {
        if (hidden) slide(false);
      } else if (delta > 8 && !hidden) slide(true);
      else if (delta < -5 && hidden) slide(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen]);

  // Close the menu whenever the page changes
  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      ref={headerRef}
      onFocusCapture={() => gsap.to(headerRef.current, { yPercent: 0, duration: 0.25, overwrite: "auto" })}
      className="sticky top-0 z-50 px-3 pt-3 sm:px-6"
    >
      <div
        className="mx-auto flex h-[62px] w-full max-w-[1280px] items-center justify-between gap-3 rounded-[20px] border pr-2.5 pl-4 backdrop-blur-xl sm:pl-5"
        style={{ backgroundColor: "var(--theme-nav-bg)", borderColor: "var(--theme-border)", color: "var(--theme-text)" }}
      >
        <Link href="/" className="inline-flex min-h-11 items-center">
          <BrandSignature compact />
        </Link>

        <nav aria-label="Main" className="hidden lg:block" onPointerLeave={() => setHovered(null)}>
          <ul className="flex">
            {LINKS.map((link) => {
              const current = link.href === "/work" ? pathname.startsWith("/work") : pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={current ? "page" : undefined}
                    onPointerEnter={() => setHovered(link.href)}
                    className={`relative inline-flex min-h-11 items-center px-5 text-[0.9375rem] font-medium ${
                      current ? "underline decoration-[#EA580C] decoration-2 underline-offset-8" : ""
                    }`}
                  >
                    {hovered === link.href && (
                      <motion.span
                        layoutId="nav-pad"
                        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-2xl"
                        style={{ backgroundColor: "var(--theme-nav-pad)" }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="ed-btn-primary !min-h-11 !px-5 whitespace-nowrap max-[359px]:!hidden">
            Contact me
          </Link>
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl lg:hidden"
                style={{ backgroundColor: "var(--theme-nav-pad)" }}
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60" />
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-x-3 top-3 z-50 max-h-[92svh] overflow-y-auto rounded-[28px] bg-[#F2792B] p-6 text-[#09090B]"
              >
                <div className="flex items-center justify-between">
                  <Dialog.Title className="text-base font-semibold">Menu</Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close menu"
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl bg-black/10"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>
                <ul className="mt-8">
                  {[...LINKS, { label: "Contact", href: "/contact" }].map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={reduced ? false : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 22, delay: 0.04 + i * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-[2.5rem] leading-tight font-semibold tracking-[-0.045em]"
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
