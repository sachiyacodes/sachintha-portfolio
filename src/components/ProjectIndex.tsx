"use client";

import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ArrowUpRight, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Badge, Card, Chip } from "@/components/ui/primitives";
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
        project.summary,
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
            placeholder="Filter by tool or project..."
            aria-label="Search projects by title, stack, or domain"
            className="h-11 w-full rounded-xl border border-black/12 bg-white px-3.5 pl-10 text-sm text-[#09090B] placeholder:text-[#786E6E] transition-colors focus:border-[#09090B] focus:outline-none"
          />
        </div>
      </div>

      {/* Clean, Low-Density Editorial Project Cards */}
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
                <p className="mt-1 text-sm font-medium text-[#524B4B]">
                  {project.type}
                </p>

                {/* Key Headline Metrics (No Wall of Text — Details Live Inside /work/[slug]) */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {project.stats.map((st) => (
                    <div
                      key={st.label}
                      className="rounded-xl border border-black/[0.07] bg-[#FAF8F7] px-3 py-2.5"
                    >
                      <p className="font-sans text-base font-semibold tracking-tight text-[#09090B]">
                        {st.value}
                      </p>
                      <p className="mt-0.5 text-xs text-[#575050]">{st.label}</p>
                    </div>
                  ))}
                </div>

                {project.image && (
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
                      className="block h-48 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>
                )}
              </div>

              <div className="mt-5 border-t border-black/[0.08] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  {/* Paired Slanted Merged [->][Full case study] Button */}
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center"
                  >
                    <span className="merge-btn-left inline-flex h-10 items-center bg-[#09090B] px-4 text-sm font-semibold text-white transition-colors duration-200 group-hover:bg-[#262626]">
                      Full case study
                    </span>
                    <span className="merge-btn-right inline-flex h-10 items-center bg-[#ECE8E6] px-3.5 text-sm font-semibold text-[#09090B] transition-colors duration-200 group-hover:bg-[#DFD9D7]">
                      →
                    </span>
                  </Link>

                  <div className="flex items-center gap-2">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="ed-btn-secondary !min-h-9 !px-3 !text-xs"
                      >
                        <span>Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="ed-btn-secondary !min-h-9 !px-3 !text-xs"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-base text-[#524B4B]">
            No projects matched that filter or search query.
          </p>
        </Card>
      )}

      <p className="mt-6 font-mono text-xs tracking-[0.1em] text-[#6B6260] uppercase">
        {visible.length} OF {projects.length} PROJECTS SHOWN
      </p>
    </div>
  );
}
