"use client";

import Link from "next/link";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="page-theme-shell flex min-h-screen items-center px-3 py-6 sm:px-6">
      <div className="mx-auto w-full max-w-[1280px] rounded-[28px] bg-[#FBC98B] p-6 text-[#09090B] sm:p-14">
        <h1 className="max-w-3xl text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-7xl">
          That didn&apos;t load properly.
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed">Trying again usually fixes it. If not, the homepage still works.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="min-h-14 cursor-pointer rounded-2xl bg-[#09090B] px-7 text-base font-semibold text-white hover:bg-[#2B2422]"
          >
            Try again
          </button>
          <Link href="/" className="inline-flex min-h-14 items-center rounded-2xl bg-white px-7 text-base font-semibold hover:bg-[#FFF1E0]">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
