"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const navItems = [
  { label: "Pipeline", href: "/#pipeline" },
  { label: "Work", href: "/work" },
  { label: "Stack", href: "/#stack" },
  { label: "About", href: "/#about" },
  { label: "Résumé", href: "/resume" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const lastYRef = useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (shouldReduceMotion || open) {
      setHidden(false);
      lastYRef.current = latest;
      return;
    }
    const prev = lastYRef.current;
    const delta = latest - prev;
    if (latest < 72) {
      setHidden(false);
    } else if (delta > 10) {
      setHidden(true);
    } else if (delta < -6) {
      setHidden(false);
    }
    lastYRef.current = latest;
  });

  function isActiveItem(href: string): boolean {
    if (href === "/work") return pathname === "/work" || pathname.startsWith("/work/");
    if (href === "/resume") return pathname === "/resume";
    return false;
  }

  return (
    <motion.header
      animate={{ y: hidden ? -84 : 0 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      onFocusCapture={() => setHidden(false)}
      className="sticky top-0 z-40 px-3 pt-2.5 sm:px-5"
    >
      <div className="mx-auto flex h-14 w-full max-w-[1220px] items-center justify-between gap-4 rounded-2xl border border-white/[0.1] bg-[#0B0B0E]/85 px-4 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:px-5">
        <Link
          href="/"
          className="group inline-flex min-h-10 items-center gap-2.5 font-sans text-base font-semibold tracking-tight text-text"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-amber-400/35 bg-amber-400/10 font-mono text-sm font-bold text-amber-300 transition-colors group-hover:border-amber-300 group-hover:bg-amber-400/20">
            SW
          </span>
          <span className="tracking-tight">SACHINTHA</span>
        </Link>

        {/* Centered Desktop Navigation (Identia-style hairline active bar) */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = isActiveItem(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative inline-flex h-14 items-center px-3.5 text-sm font-medium transition-colors ${
                  active ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-bar"
                    className="absolute right-2 bottom-0 left-2 h-[2px] bg-white"
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Desktop Pills (Dark secondary + Crisp White primary pill like Identia) */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href="https://github.com/sachiyacodes"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/28 hover:bg-white/[0.1] hover:text-white"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
          </a>
          <Link
            href="/#contact"
            className="inline-flex min-h-9 items-center rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-black transition-all hover:bg-amber-200"
          >
            Contact
          </Link>
        </div>

        {/* Mobile navigation drawer */}
        <div className="md:hidden">
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-surface-2 text-text transition-colors hover:border-white/25"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs" />
              <Dialog.Content className="fixed inset-x-4 top-4 z-50 rounded-2xl border border-white/15 bg-[#0B0B0E] p-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <Dialog.Title className="font-sans text-base font-semibold text-text">
                    Navigation
                  </Dialog.Title>
                  <Dialog.Description className="sr-only">
                    Jump to portfolio sections and external profiles
                  </Dialog.Description>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-surface-2 text-text"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>
                <nav aria-label="Mobile navigation" className="mt-4 grid gap-1.5">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-11 items-center rounded-xl px-3.5 text-base font-medium text-text hover:bg-surface-2"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/#contact"
                    onClick={() => setOpen(false)}
                    className="mt-1 flex min-h-11 items-center justify-center rounded-xl bg-white px-3.5 text-base font-semibold text-black"
                  >
                    Contact
                  </Link>
                  <a
                    href="https://github.com/sachiyacodes"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpen(false)}
                    className="mt-1 flex min-h-11 items-center justify-between rounded-xl border border-white/12 bg-surface-2 px-3.5 text-base font-medium text-text"
                  >
                    <span>GitHub (@sachiyacodes)</span>
                    <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
                  </a>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </motion.header>
  );
}
