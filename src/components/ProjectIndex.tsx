"use client";

import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SpotlightCard } from "@/components/Reveal";
import { Badge, Card, Chip } from "@/components/ui/primitives";
import { categories, projects, type ProjectCategory } from "@/data/projects";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", ...categories];

export function ProjectIndex() {
  const [active, setActive] = useState<Filter>("All");
  const [query, setQuery] = useState("");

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
      {/* Filter chips + search */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {filters.map((filter) => {
            const pressed = active === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={pressed}
                onClick={() => setActive(filter)}
                className={`inline-flex min-h-10 cursor-pointer items-center rounded-xl border px-3.5 py-2 font-mono text-sm font-medium transition-colors ${
                  pressed
                    ? "border-amber-400/60 bg-amber-400/14 text-amber-200"
                    : "border-white/12 bg-surface text-text-muted hover:border-white/25 hover:text-text"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stack or project..."
            aria-label="Search projects by title, stack, or domain"
            className="min-h-10 w-full rounded-xl border border-white/12 bg-surface py-2 pr-3.5 pl-10 text-sm text-text placeholder:text-text-muted focus:border-amber-400 focus:outline-none"
          />
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visible.map((project) => (
            <SpotlightCard
              key={project.slug}
              interactive
              className="group flex flex-col justify-between p-5 sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="font-mono text-sm font-medium"
                    style={{ color: project.accentHex }}
                  >
                    {project.number} · {project.category.toUpperCase()}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.badges.map((b) => (
                      <Badge key={b.label} tone={b.tone}>
                        {b.label}
                      </Badge>
                    ))}
                  </div>
                </div>

                <h2 className="mt-3 text-2xl font-bold tracking-tight text-text">
                  <Link href={`/work/${project.slug}`} className="hover:underline">
                    {project.title}
                  </Link>
                </h2>
                <p className="mt-1 font-mono text-sm text-text-muted">{project.type}</p>
                <p className="mt-3 text-base text-zinc-200">{project.summary}</p>

                {project.image && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#0C0C0F]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? `${project.title} screenshot`}
                      width={project.imageWidth ?? 1440}
                      height={project.imageHeight ?? 1000}
                      sizes="(max-width: 768px) 94vw, 540px"
                      className="media-dezoom block h-auto w-full object-cover object-top"
                    />
                  </div>
                )}
              </div>

              <div className="mt-5 border-t border-white/[0.08] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </div>
                <p className="mt-3 text-sm text-text-muted">{project.caveat}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-text transition-colors group-hover:text-amber-300"
                  >
                    <span>Read case study</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <div className="flex items-center gap-3">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-10 items-center gap-1 font-mono text-sm text-emerald-300 hover:underline"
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
                        className="inline-flex min-h-10 items-center gap-1 font-mono text-sm text-text-muted hover:text-text"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-base text-text-muted">
            No projects matched that filter or search query.
          </p>
        </Card>
      )}

      <p className="mt-6 font-mono text-sm text-text-muted">
        {visible.length} OF {projects.length} PROJECTS SHOWN
      </p>
    </div>
  );
}
