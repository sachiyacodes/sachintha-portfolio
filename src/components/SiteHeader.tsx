"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/#about" },
  { label: "Stack", href: "/#stack" },
  { label: "Résumé", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 font-sans text-base font-semibold tracking-tight text-text"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/15 bg-surface-2 font-mono text-sm font-bold text-emerald-400">
            SW
          </span>
          <span>Sachintha Wijekoon</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-10 items-center rounded-lg px-3.5 text-sm font-medium text-text-muted transition-colors hover:bg-white/[0.05] hover:text-text"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/sachiyacodes"
            target="_blank"
            rel="noreferrer"
            className="ml-2 inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/12 bg-surface-2 px-3.5 text-sm font-medium text-text transition-colors hover:border-white/25 hover:bg-zinc-800"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile navigation drawer */}
        <div className="md:hidden">
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/12 bg-surface text-text transition-colors hover:border-white/25"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs" />
              <Dialog.Content className="fixed inset-x-4 top-4 z-50 rounded-2xl border border-white/14 bg-surface p-5 shadow-2xl">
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
                  <a
                    href="https://github.com/sachiyacodes"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpen(false)}
                    className="mt-2 flex min-h-11 items-center justify-between rounded-xl border border-white/12 bg-surface-2 px-3.5 text-base font-medium text-text"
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
    </header>
  );
}
