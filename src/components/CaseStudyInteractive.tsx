"use client";

import * as Collapsible from "@radix-ui/react-collapsible";
import { Check, ChevronDown, Copy } from "lucide-react";
import { useState } from "react";

export function HonestBoundariesPanel({ limits }: { limits: string[] }) {
  const [open, setOpen] = useState(true);

  return (
    <Collapsible.Root
      open={open}
      onOpenChange={setOpen}
      className="rounded-2xl border border-amber-400/20 bg-surface"
    >
      <Collapsible.Trigger asChild>
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
        >
          <div>
            <p className="font-mono text-sm text-amber-300 uppercase">
              Honest Boundaries &amp; Limitations
            </p>
            <h2 className="mt-1 text-xl font-bold text-text">
              What this project does not claim
            </h2>
          </div>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-surface-2 text-text-muted">
            <ChevronDown
              className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </span>
        </button>
      </Collapsible.Trigger>
      <Collapsible.Content className="border-t border-white/[0.08] px-5 py-4 sm:px-6">
        <ul className="grid gap-3">
          {limits.map((limit) => (
            <li
              key={limit}
              className="flex gap-3 text-base leading-relaxed text-zinc-200"
            >
              <span className="font-mono text-amber-400" aria-hidden="true">
                —
              </span>
              <span>{limit}</span>
            </li>
          ))}
        </ul>
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

export function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard API restricted */
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/12 bg-surface-2 px-3 py-1 font-mono text-sm text-zinc-200 transition-colors hover:border-white/28"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
