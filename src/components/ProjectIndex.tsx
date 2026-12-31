"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { projectLook, projectStatus } from "@/data/projectLook";
import { type ProjectCategory, projects } from "@/data/projects";

type Filter = "All" | ProjectCategory;
const FILTERS: Array<{ key: Filter; label: string }> = [
  { key: "All", label: "Everything" },
  { key: "ML", label: "Machine learning" },
  { key: "Analytics", label: "Data" },
  { key: "Software", label: "Apps" },
  { key: "Group", label: "Group work" },
];

export function ProjectIndex() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (active !== "All" && p.category !== active) return false;
      if (!q) return true;
      return [p.title, p.type, projectLook(p.slug).line, projectStatus(p.badges), ...p.stack, ...p.skillTags]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [active, query]);

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">Filter projects</legend>
          {FILTERS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={active === key}
              onClick={() => setActive(key)}
              className={`relative min-h-11 cursor-pointer rounded-full px-5 text-[0.9375rem] font-semibold transition-colors ${
                active === key ? "text-white" : "bg-black/[0.06] text-[#09090B] hover:bg-black/[0.11]"
              }`}
            >
              {active === key && (
                <motion.span
                  layoutId="project-filter"
                  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[#09090B]"
                />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </fieldset>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or tool"
          aria-label="Search projects by name or tool"
          className="h-12 w-full rounded-2xl border border-black/15 bg-white px-5 text-base text-[#09090B] placeholder:text-[#6B6260] focus:border-[#09090B] focus:outline-none lg:max-w-xs"
        />
      </div>

      <p aria-live="polite" className="sr-only">
        {visible.length} projects shown
      </p>

      {visible.length === 0 ? (
        <div className="rounded-[28px] bg-[#FBC98B] p-10">
          <p className="text-2xl font-semibold tracking-[-0.03em]">Nothing matches that.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActive("All");
            }}
            className="mt-4 min-h-11 cursor-pointer rounded-2xl bg-[#09090B] px-5 text-sm font-semibold text-white"
          >
            Show every project
          </button>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 lg:gap-5">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, i) => {
              const look = projectLook(project.slug);
              const status = projectStatus(project.badges);
              const wide = visible.length % 2 === 1 && i === 0;
              return (
                <motion.li
                  key={project.slug}
                  layout={reduced ? false : "position"}
                  initial={reduced ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 260, damping: 26 }}
                  className={wide ? "md:col-span-2" : ""}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className={`project-tile group flex h-full flex-col overflow-hidden rounded-[28px] ${
                      look.dark ? "text-white" : "text-[#09090B]"
                    } ${wide ? "lg:flex-row" : ""}`}
                    style={{ background: look.background }}
                  >
                    <span className={`block p-6 sm:p-8 ${wide ? "lg:flex lg:w-[40%] lg:flex-col lg:justify-between lg:p-10" : ""}`}>
                      <span className="block text-3xl leading-[1.05] font-semibold tracking-[-0.035em] sm:text-4xl">
                        {project.shortTitle}
                      </span>
                      <span className={`block ${wide ? "mt-3 lg:mt-0" : "mt-3"}`}>
                        <span className="block text-lg leading-snug">{look.line}</span>
                        <span className={`mt-2 block text-sm ${look.dark ? "text-white/80" : "text-[#3B322F]"}`}>
                          {project.stack.slice(0, 3).join(", ")}
                          {status && ` (${status.toLowerCase()})`}
                        </span>
                      </span>
                    </span>
                    {project.image && (
                      <span
                        className={`block h-[250px] overflow-hidden pl-6 sm:h-[300px] sm:pl-8 ${
                          wide ? "lg:mt-10 lg:h-[380px] lg:w-[60%] lg:pl-0" : ""
                        }`}
                      >
                        <Image
                          src={project.image}
                          alt=""
                          width={project.imageWidth ?? 1440}
                          height={project.imageHeight ?? 1000}
                          sizes="(max-width: 768px) 94vw, 760px"
                          className="tile-shot h-full w-full rounded-tl-2xl object-cover object-left-top"
                        />
                      </span>
                    )}
                  </Link>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
