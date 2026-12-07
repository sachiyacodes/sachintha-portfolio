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
    <div className="page-theme-shell mx-auto flex min-h-screen w-full max-w-[1240px] items-center px-4 py-16 sm:px-6">
      <Card className="w-full max-w-xl p-8">
        <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
          UNEXPECTED ERROR
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-[#09090B]">
          Something interrupted rendering this view
        </h1>
        <p className="mt-2 text-base text-[#524B4B]">
          Retry rendering the page or return to the homepage.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={reset}
            className="ed-btn-primary cursor-pointer"
          >
            Try again
          </button>
          <Link href="/" className="ed-btn-secondary">
            Back Home
          </Link>
        </div>
      </Card>
    </div>
  );
}
