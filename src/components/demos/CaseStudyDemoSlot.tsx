"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/primitives";

function DemoFallback({
  title,
  summary,
  onActivate,
}: {
  title: string;
  summary: string;
  onActivate?: () => void;
}) {
  return (
    <Card className="mb-12 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-sm text-emerald-400 uppercase">
            Interactive Artifact · Verified Static Dataset
          </p>
          <h2 className="mt-1 text-xl font-bold text-text">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm text-text-muted">{summary}</p>
        </div>
        {onActivate && (
          <button
            type="button"
            onClick={onActivate}
            className="min-h-11 rounded-xl border border-white/14 bg-surface-2 px-4 py-2 text-sm font-medium text-text hover:border-white/30"
          >
            Load interactive explorer
          </button>
        )}
      </div>
    </Card>
  );
}

const LazyTouchlineDemo = dynamic(
  () => import("@/components/demos/TouchlineDemo").then((mod) => mod.TouchlineDemo),
  {
    ssr: false,
    loading: () => (
      <DemoFallback
        title="2025/26 Out-of-Time Confirmation Explorer (380 unseen fixtures)"
        summary="Loading 380 calibrated match probability records (Retained Logistic Baseline: 1.0489 log loss, 47.63% accuracy, 0.0237 ECE)…"
      />
    ),
  },
);

const LazyRetailPulseDemo = dynamic(
  () =>
    import("@/components/demos/RetailPulseDemo").then((mod) => mod.RetailPulseDemo),
  {
    ssr: false,
    loading: () => (
      <DemoFallback
        title="Chronological Expanding-Window & 14-Day Holdout Forecast Explorer"
        summary="Loading expanding-window fold and 14-day holdout forecasts (32.07% holdout WAPE on 522,504 cleaned UCI rows)…"
      />
    ),
  },
);

export function CaseStudyDemoSlot({ slug }: { slug: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;
    if (typeof window !== "undefined" && window.location.hash === "#interactive-demo") {
      setShouldLoad(true);
      return;
    }

    const onHashChange = () => {
      if (window.location.hash === "#interactive-demo") {
        setShouldLoad(true);
      }
    };
    window.addEventListener("hashchange", onHashChange);

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return () => window.removeEventListener("hashchange", onHashChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "420px 0px" },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [shouldLoad]);

  if (slug !== "touchline" && slug !== "retailpulse") {
    return null;
  }

  return (
    <div id="interactive-demo" ref={containerRef} className="scroll-mt-24">
      {!shouldLoad ? (
        slug === "touchline" ? (
          <DemoFallback
            title="2025/26 Out-of-Time Confirmation Explorer (380 unseen fixtures)"
            summary="Retained logistic baseline: 1.0489 calibrated log loss, 47.63% accuracy (181/380), 0.0237 ECE across 380 chronological fixtures."
            onActivate={() => setShouldLoad(true)}
          />
        ) : (
          <DemoFallback
            title="Chronological Expanding-Window & 14-Day Holdout Forecast Explorer"
            summary="56-day Weekday Mean selected across 3 expanding folds: 32.07% holdout WAPE on 522,504 cleaned UCI rows (vs 35.13% 7-day Seasonal Naive)."
            onActivate={() => setShouldLoad(true)}
          />
        )
      ) : slug === "touchline" ? (
        <LazyTouchlineDemo />
      ) : (
        <LazyRetailPulseDemo />
      )}
    </div>
  );
}
