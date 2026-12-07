"use client";

import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ArrowUpRight, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Badge, Card } from "@/components/ui/primitives";
import { categories, type ProjectCategory, projects } from "@/data/projects";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", ...categories];

export function ProjectIndex() {
  const [active, setActive] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const barRef = useRef<HTMLDivElement | null>(null);
  const pillPadRef = useRef<HTMLSpanElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    gsap.registerPlugin(Flip);
  }, []);

  const syncActivePad = useCallback((filterKey: Filter, animate: boolean) => {
    const bar = barRef.current;
    const pad = pillPadRef.current;
    const btn = btnRefs.current[filterKey];
    if (!bar || !pad || !btn) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const barRect = bar.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const x = btnRect.left - barRect.left;
    const y = btnRect.top - barRect.top;

    if (!animate || reduced) {
      gsap.set(pad, { x, y, width: btnRect.width, height: btnRect.height, opacity: 1 });
      return;
    }

    const state = Flip.getState(pad);
    gsap.set(pad, { x, y, width: btnRect.width, height: btnRect.height, opacity: 1 });
    Flip.from(state, { duration: 0.36, ease: "power3.out", overwrite: true });
  }, []);

  useEffect(() => {
    syncActivePad(active, false);
    const onResize = () => syncActivePad(active, false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active, syncActivePad]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCat = active === "All" || project.category === active;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.type,
        ...project.stack,
        ...project.badges.map((b) => b.label),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [active, query]);

  return (
    <div>
      {/* Clean Gliding Filter Bar + Search */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          ref={barRef}
          role="group"
          aria-label="Filter projects by category"
          className="relative inline-flex w-fit flex-wrap gap-1 rounded-2xl border border-black/10 bg-white/75 p-1.5 backdrop-blur-xs"
        >
          <span
            ref={pillPadRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 rounded-xl bg-[#09090B] opacity-0"
          />
          {filters.map((filter) => {
            const pressed = active === filter;
            return (
              <button
                key={filter}
                ref={(el) => {
                  btnRefs.current[filter] = el;
                }}
                type="button"
                aria-pressed={pressed}
                onClick={() => {
                  setActive(filter);
                  window.requestAnimationFrame(() => syncActivePad(filter, true));
                }}
                className={`relative z-10 inline-flex min-h-9 cursor-pointer items-center rounded-xl px-3.5 py-1.5 font-sans text-sm font-medium transition-colors duration-200 ${
                  pressed ? "text-white" : "text-[#453F3D] hover:text-[#09090B]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B6260]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects by title or stack"
            className="h-11 w-full rounded-xl border border-black/12 bg-white px-3.5 pl-10 text-sm text-[#09090B] placeholder:text-[#786E6E] transition-colors focus:border-[#09090B] focus:outline-none"
          />
        </div>
      </div>

      {/* Minimal Visual Project Cards — Title, 1-Line Type, Visual, and Direct Link to Full Details Page */}
      {visible.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visible.map((project) => (
            <Card
              key={project.slug}
              interactive
              className="group flex flex-col justify-between p-5 sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-[0.1em] text-[#C2410C] uppercase">
                    {project.number} · {project.category}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.badges.map((b) => (
                      <Badge key={b.label} tone={b.tone}>
                        {b.label}
                      </Badge>
                    ))}
                  </div>
                </div>

                <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[#09090B]">
                  <Link href={`/work/${project.slug}`} className="hover:opacity-75">
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-1 text-sm text-[#524B4B]">{project.type}</p>

                {project.image ? (
                  <Link
                    href={`/work/${project.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="mt-4 block overflow-hidden rounded-2xl border border-black/[0.08] bg-[#101014]"
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? `${project.title} screenshot`}
                      width={project.imageWidth ?? 1440}
                      height={project.imageHeight ?? 1000}
                      sizes="(max-width: 768px) 94vw, 540px"
                      className="block h-52 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>
                ) : (
                  <Link
                    href={`/work/${project.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="mt-4 flex h-52 items-center justify-center rounded-2xl border border-black/[0.08] bg-[#FAF8F7] px-6"
                  >
                    <span className="font-mono text-xs tracking-[0.12em] text-[#524B4B] uppercase">
                      {project.stack.join(" · ")}
                    </span>
                  </Link>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-xs text-[#6B6260]">
                  {project.stack.slice(0, 3).join(" · ")}
                </span>

                <div className="flex items-center gap-2">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ed-btn-secondary !min-h-9 !px-3 !text-xs"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href={`/work/${project.slug}`}
                    className="ed-btn-primary !min-h-9 !px-4 !text-xs"
                  >
                    <span>Open Case Study →</span>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-base text-[#524B4B]">No matching projects.</p>
        </Card>
      )}
    </div>
  );
}
