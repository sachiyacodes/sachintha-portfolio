"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { resumeData } from "@/data/resume";

export function CopyEmail({ className = "" }: { className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl px-4 text-sm font-semibold transition-colors ${className}`}
    >
      {state === "copied" ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      <span aria-live="polite">
        {state === "copied" ? "Copied" : state === "failed" ? "Couldn't copy" : "Copy email"}
      </span>
    </button>
  );
}
