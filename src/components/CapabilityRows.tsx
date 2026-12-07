import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

const CAPABILITIES = [
  {
    index: "01",
    title: "Out-of-Time Machine Learning",
    detail:
      "Chronological walk-forward training, probability calibration, and paired bootstrap gates that stop overfit models before serving.",
    proof: "6,080 fixtures",
    href: "/work/touchline",
  },
  {
    index: "02",
    title: "SQL Pipelines & Sales Forecasting",
    detail:
      "Reproducible Python-to-PostgreSQL & BigQuery ingestion with exact Decimal revenue parity, star-schema views, and expanding-window holdouts.",
    proof: "522,504 rows",
    href: "/work/retailpulse",
  },
  {
    index: "03",
    title: "Transactional Web & Desktop Software",
    detail:
      "Full-stack Next.js + PostgreSQL POS systems with row-level concurrency locks, plus zero-cloud C# / .NET local-network desktop apps.",
    proof: "POS + LAN TCP",
    href: "/work/ud-camera",
  },
];

export function CapabilityRows() {
  return (
    <section
      aria-labelledby="capabilities-heading"
      className="mx-auto w-full max-w-[1200px] px-4 py-12 sm:px-6 md:py-16"
    >
      <Reveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-sm tracking-wider text-amber-300 uppercase">
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-amber-400" aria-hidden="true" />
              <span>What I Build</span>
            </p>
            <h2
              id="capabilities-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Three layers, one end-to-end workflow
            </h2>
          </div>
          <span className="font-mono text-sm text-text-muted">
            Select any discipline to inspect flagship proof
          </span>
        </div>
      </Reveal>

      <div className="divide-y divide-white/[0.1] border-y border-white/[0.1]">
        {CAPABILITIES.map((item, idx) => (
          <Reveal key={item.index} delay={idx * 0.06}>
            <Link
              href={item.href}
              className="group grid grid-cols-1 items-center gap-3 px-3 py-6 transition-all duration-300 hover:bg-white hover:px-5 hover:text-black focus-visible:bg-white focus-visible:px-5 focus-visible:text-black sm:px-4 md:grid-cols-12 md:gap-6"
            >
              <div className="flex items-baseline gap-3 md:col-span-4">
                <span className="font-mono text-sm text-amber-400 transition-colors group-hover:text-amber-700 group-focus-visible:text-amber-700">
                  {item.index}
                </span>
                <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                  {item.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-zinc-400 transition-colors group-hover:text-zinc-700 group-focus-visible:text-zinc-700 md:col-span-5">
                {item.detail}
              </p>

              <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                <span className="hidden font-mono text-sm whitespace-nowrap text-zinc-400 transition-colors group-hover:text-zinc-600 group-focus-visible:text-zinc-600 lg:inline">
                  {item.proof}
                </span>
                <span className="chamfer-pill inline-flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 font-mono text-sm font-semibold text-white transition-all duration-300 group-hover:bg-black group-hover:text-amber-300 group-focus-visible:bg-black group-focus-visible:text-amber-300">
                  <span>Inspect</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
