"use client";

import { Check, Copy } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { FlowNode } from "@/data/caseStudies";

/* Steps on the left, the chosen step explained on the right. The dark marker slides between steps. */
export function InteractiveFlowDiagram({ nodes }: { nodes: FlowNode[] }) {
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const active = nodes[selected] ?? nodes[0];

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
      <ol className="grid content-start gap-1.5">
        {nodes.map((node, i) => {
          const on = i === selected;
          return (
            <li key={node.step}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setSelected(i)}
                className={`relative flex min-h-14 w-full cursor-pointer items-center gap-4 rounded-2xl px-4 py-3 text-left text-base font-semibold transition-colors ${
                  on ? "text-white" : "text-[#09090B] hover:bg-black/[0.05]"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="flow-step"
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-2xl bg-[#09090B]"
                  />
                )}
                <span
                  className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm transition-colors ${
                    on ? "bg-[#F2792B] text-[#09090B]" : "bg-[#FCE1C4]"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="relative">{node.step}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div aria-live="polite" className="rounded-[24px] bg-[#FBC98B] p-6 text-[#09090B] sm:p-8">
        <motion.div
          key={selected}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-2xl leading-tight font-semibold tracking-[-0.025em]">{active.step}</p>
          <p className="mt-4 text-base leading-relaxed">{active.detail}</p>
        </motion.div>
      </div>
    </div>
  );
}

export function HonestBoundariesPanel({ limits }: { limits: string[] }) {
  return (
    <section aria-labelledby="limits-heading" className="rounded-[28px] bg-[#0C0B0D] p-6 text-white sm:p-10">
      <h2 id="limits-heading" className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
        What it doesn&apos;t do
      </h2>
      <ul className="mt-6 grid gap-x-12 lg:grid-cols-2">
        {limits.map((limit) => (
          <li key={limit} className="border-t border-white/20 py-4 text-base leading-relaxed text-white/90">
            {limit}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CopyCodeButton({ code, label = "Copy" }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard API unavailable */
    }
  }

  return (
    <button type="button" onClick={handleCopy} className="ed-btn-secondary !min-h-10 cursor-pointer !px-4">
      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      <span>{copied ? "Copied" : label}</span>
    </button>
  );
}
