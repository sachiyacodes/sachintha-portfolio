"use client";

import Link from "next/link";
import { Card } from "@/components/ui/primitives";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1200px] items-center px-4 py-16 sm:px-6">
      <Card className="w-full max-w-xl p-8">
        <p className="font-mono text-sm text-amber-300 uppercase">
          Unexpected Error
        </p>
        <h1 className="mt-2 text-2xl font-bold text-text">
          Something interrupted rendering this view
        </h1>
        <p className="mt-2 text-base text-text-muted">
          You can retry rendering the page or return to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-text px-4 py-2.5 text-sm font-medium text-bg hover:bg-zinc-200"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/14 bg-surface-2 px-4 py-2.5 text-sm font-medium text-text hover:border-white/28"
          >
            Back home
          </Link>
        </div>
      </Card>
    </div>
  );
}
