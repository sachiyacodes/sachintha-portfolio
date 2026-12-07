"use client";

import * as Collapsible from "@radix-ui/react-collapsible";
import { Check, ChevronDown, Copy } from "lucide-react";
import { useState } from "react";
import type { FlowNode } from "@/data/caseStudies";

export function InteractiveFlowDiagram({
  nodes,
}: {
  nodes: FlowNode[];
  accentHex?: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = nodes[selectedIndex] ?? nodes[0];

  return (
    <div>
      <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {nodes.map((node, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <li key={node.step}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedIndex(idx)}
                className={`flex h-full w-full cursor-pointer items-start gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${
                  isSelected
                    ? "border-[#09090B] bg-[#09090B] text-white shadow-sm"
                    : "border-black/10 bg-[#FAF8F7] text-[#272220] hover:border-black/25 hover:bg-white"
                }`}
              >
                <span
                  className={`font-mono text-xs font-bold ${
                    isSelected ? "text-[#FB923C]" : "text-[#C2410C]"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium">{node.step}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {active && (
        <div
          aria-live="polite"
          className="mt-4 rounded-2xl border border-black/10 bg-[#FAF8F7] px-5 py-4"
        >
          <p className="font-mono text-xs font-semibold tracking-[0.08em] text-[#C2410C] uppercase">
            STAGE {String(selectedIndex + 1).padStart(2, "0")} · {active.step}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#272220]">
            {active.detail}
          </p>
        </div>
      )}
    </div>
  );
}

export function HonestBoundariesPanel({ limits }: { limits: string[] }) {
  const [open, setOpen] = useState(true);

  return (
    <Collapsible.Root
      open={open}
      onOpenChange={setOpen}
      className="rounded-[22px] border border-amber-700/25 bg-white shadow-[0_12px_32px_-20px_rgba(9,9,11,0.08)]"
    >
      <Collapsible.Trigger asChild>
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
        >
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
              HONEST BOUNDARIES &amp; LIMITATIONS
            </p>
            <h2 className="mt-1 text-xl font-semibold text-[#09090B]">
              What this project does not claim
            </h2>
          </div>
          <span className="ed-btn-secondary !h-9 !w-9 !min-h-9 !p-0">
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </span>
        </button>
      </Collapsible.Trigger>
      <Collapsible.Content className="border-t border-black/[0.08] px-5 py-4 sm:px-6">
        <ul className="grid gap-2.5">
          {limits.map((limit) => (
            <li
              key={limit}
              className="flex gap-3 text-sm leading-relaxed text-[#383230] sm:text-base"
            >
              <span className="font-mono font-bold text-[#EA580C]" aria-hidden="true">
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

export function CopyCodeButton({
  code,
  label = "Copy",
}: {
  code: string;
  label?: string;
}) {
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
    <button
      type="button"
      onClick={handleCopy}
      className="ed-btn-secondary !min-h-9 cursor-pointer !px-3 !py-1 font-mono !text-xs"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
