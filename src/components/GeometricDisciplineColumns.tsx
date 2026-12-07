"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";

/*
 * [SRC-VERIFIED] Five Self-Drawing 1px Geometric SVG Line-Art Columns (Ref 66.5s–70.0s, .serve-ill):
 * Triggered once on viewport entry by adding .is-drawn:
 * - .s (solid 1px dark stroke) & .d (dashed 4 4 stroke) transition opacity 0->1 (1.2s) and
 *   translate/scale(0.8->1) (1.7s cubic-bezier(0.22, 1, 0.36, 1)) with 150ms index stagger
 * - .r (rotating geometric group) rotates smoothly from -30deg -> 0deg over 3.0s cubic-bezier(0.22, 1, 0.36, 1)
 */

type DisciplineColumn = {
  id: string;
  number: string;
  title: string;
  description: string;
  kind: "hexagons" | "bars" | "arcs" | "cubes" | "pentagon";
};

const COLUMNS: DisciplineColumn[] = [
  {
    id: "col-audit",
    number: "01",
    title: "Immutable Source Auditing",
    description:
      "SHA-256 raw file checksums, 66 documented EPL date repairs, and sequential exclusion logs before modelling begins.",
    kind: "hexagons",
  },
  {
    id: "col-chron",
    number: "02",
    title: "Chronological Validation",
    description:
      "Strictly earlier-date feature cutoffs, monthly walk-forward refits, and untouched holdout windows free of future leakage.",
    kind: "bars",
  },
  {
    id: "col-sql",
    number: "03",
    title: "Star-Schema Reconciliation",
    description:
      "Single cleaned batch contracts shared across Python, 14 PostgreSQL analytical views, and BigQuery SQL queries.",
    kind: "arcs",
  },
  {
    id: "col-tx",
    number: "04",
    title: "Transactional Integrity",
    description:
      "Sorted FOR UPDATE row locks, FIFO cost-batch depletion, and PL/pgSQL database triggers blocking silent financial edits.",
    kind: "cubes",
  },
  {
    id: "col-ci",
    number: "05",
    title: "Automated CI & Gate Checks",
    description:
      "Pre-registered bootstrap promotion gates, disposable PostgreSQL 16 Docker health runs, and loopback socket regression suites.",
    kind: "pentagon",
  },
];

function DisciplineIllustration({ kind }: { kind: DisciplineColumn["kind"] }) {
  const s = (i: number, c = 0): CSSProperties =>
    ({ "--i": i, "--c": `${c}ms` }) as CSSProperties;

  return (
    <svg aria-hidden="true" viewBox="0 0 140 140" className="serve-ill">
      {kind === "hexagons" && (
        <g className="r" style={{ "--c": "0ms" } as CSSProperties}>
          <polygon
            className="s"
            style={s(0)}
            points="70,14 118,42 118,98 70,126 22,98 22,42"
          />
          <polygon
            className="d"
            style={s(1)}
            points="70,30 104,50 104,90 70,110 36,90 36,50"
          />
          <polygon
            className="s"
            style={s(2)}
            points="70,46 90,58 90,82 70,94 50,82 50,58"
          />
          <circle className="s" style={s(3)} cx="70" cy="70" r="6" />
        </g>
      )}

      {kind === "bars" && (
        <g>
          <line className="d" style={s(0, 60)} x1="18" y1="114" x2="122" y2="114" />
          <rect className="s" style={s(1, 60)} x="26" y="76" width="14" height="38" rx="2" />
          <rect className="s" style={s(2, 60)} x="48" y="58" width="14" height="56" rx="2" />
          <rect className="s" style={s(3, 60)} x="70" y="42" width="14" height="72" rx="2" />
          <rect className="d" style={s(4, 60)} x="92" y="26" width="18" height="88" rx="2" />
          <circle className="s" style={s(4, 120)} cx="101" cy="26" r="3.5" />
        </g>
      )}

      {kind === "arcs" && (
        <g className="r" style={{ "--c": "90ms" } as CSSProperties}>
          <circle className="d" style={s(0, 90)} cx="70" cy="70" r="52" />
          <path
            className="s"
            style={s(1, 90)}
            d="M 32 70 A 38 38 0 1 1 108 70"
          />
          <path
            className="s"
            style={s(2, 90)}
            d="M 46 70 A 24 24 0 1 0 94 70"
          />
          <polygon
            className="s"
            style={s(3, 90)}
            points="70,56 82,63 82,77 70,84 58,77 58,63"
          />
        </g>
      )}

      {kind === "cubes" && (
        <g className="r" style={{ "--c": "140ms" } as CSSProperties}>
          <polygon
            className="s"
            style={s(0, 140)}
            points="70,20 112,44 112,92 70,116 28,92 28,44"
          />
          <path
            className="s"
            style={s(1, 140)}
            d="M28 44 L70 68 L112 44 M70 68 L70 116"
          />
          <polygon
            className="d"
            style={s(2, 140)}
            points="70,38 96,53 96,83 70,98 44,83 44,53"
          />
        </g>
      )}

      {kind === "pentagon" && (
        <g className="r" style={{ "--c": "180ms" } as CSSProperties}>
          <circle className="d" style={s(0, 180)} cx="70" cy="70" r="50" />
          <polygon
            className="s"
            style={s(1, 180)}
            points="70,22 115,55 98,108 42,108 25,55"
          />
          <polygon
            className="d"
            style={s(2, 180)}
            points="70,42 96,61 86,92 54,92 44,61"
          />
          <path
            className="s"
            style={s(3, 180)}
            d="M70 22 L70 70 L115 55 M70 70 L98 108 M70 70 L42 108 M70 70 L25 55"
          />
        </g>
      )}
    </svg>
  );
}

export function GeometricDisciplineColumns() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setDrawn(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.22 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="disciplines"
      ref={sectionRef}
      aria-labelledby="disciplines-heading"
      className={`pt-6 pb-24 sm:pb-32 ${drawn ? "is-drawn" : ""}`}
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
        <div data-reveal-scope className="mb-14 max-w-2xl">
          <p
            data-reveal-block
            className="font-mono text-xs font-medium tracking-[0.14em] text-[#C2410C] uppercase"
          >
            ENGINEERING METHODOLOGY
          </p>
          <h2
            id="disciplines-heading"
            data-reveal-lines
            className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] sm:text-[2.5rem] sm:leading-[1.1]"
            style={{ color: "var(--theme-text)" }}
          >
            Built for reviewers who read the code.{" "}
            <span style={{ color: "var(--theme-heading-accent)" }}>
              Five standards applied across repositories.
            </span>
          </h2>
        </div>

        {/* 5 Vertical Hairline-Divided Self-Drawing SVG Columns */}
        <div
          data-reveal-scope
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0"
        >
          {COLUMNS.map((col, idx) => (
            <article
              key={col.id}
              data-reveal-block
              className={`flex flex-col justify-between ${
                idx > 0 ? "lg:border-l lg:pl-6" : ""
              } ${idx < COLUMNS.length - 1 ? "lg:pr-6" : ""}`}
              style={{ borderColor: "var(--theme-border)" }}
            >
              <div>
                <div className="mb-7 flex h-36 items-center justify-start">
                  <DisciplineIllustration kind={col.kind} />
                </div>

                <p
                  className="font-mono text-xs tracking-[0.12em]"
                  style={{ color: "var(--theme-muted)" }}
                >
                  {col.number}
                </p>
                <h3
                  className="mt-1.5 text-lg font-semibold tracking-[-0.015em]"
                  style={{ color: "var(--theme-text)" }}
                >
                  {col.title}
                </h3>
              </div>

              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: "var(--theme-muted)" }}
              >
                {col.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
