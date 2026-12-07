"use client";

import Link from "next/link";
import { useState } from "react";
import { SpotlightCard } from "@/components/Reveal";
import type { PortfolioProject } from "@/data/projects";

type SkillGroup = {
  title: string;
  subtitle: string;
  skills: string[];
};

/* Ordered strictly per Master Brief §7:
   Python, SQL, scikit-learn, BigQuery, PostgreSQL first, then Next.js, TypeScript, C#/.NET */
const skillGroups: SkillGroup[] = [
  {
    title: "Data Science & Machine Learning",
    subtitle: "Primary focus — feature pipelines, statistical intervals, and temporal validation",
    skills: [
      "Python",
      "SQL",
      "scikit-learn",
      "BigQuery",
      "PostgreSQL",
      "Pandas",
      "SciPy",
      "Time-Split Validation",
    ],
  },
  {
    title: "Software & Application Delivery",
    subtitle: "Shipping evaluated analyses and transactional systems as usable software",
    skills: [
      "Next.js",
      "TypeScript",
      "React",
      "FastAPI",
      "Prisma",
      "C# / .NET",
    ],
  },
  {
    title: "Data Apps, Testing & Reproducibility",
    subtitle: "Automated regression gates, containerized pipelines, and local-first demos",
    skills: ["Streamlit", "pytest", "Docker"],
  },
];

export function TechStackMatrix({ projects }: { projects: PortfolioProject[] }) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const matchingSlugs = new Set(
    selectedSkill
      ? projects
          .filter((p) => p.skillTags.includes(selectedSkill))
          .map((p) => p.slug)
      : [],
  );

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="grid grid-cols-1 gap-4 lg:col-span-8">
        {skillGroups.map((group) => (
          <SpotlightCard interactive={false} key={group.title} className="p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-text">{group.title}</h3>
            <p className="mt-1 text-sm text-text-muted">{group.subtitle}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => {
                const isSelected = selectedSkill === skill;
                const count = projects.filter((p) => p.skillTags.includes(skill)).length;
                return (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedSkill(isSelected ? null : skill)}
                    onMouseEnter={() => setSelectedSkill(skill)}
                    className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-sm transition-colors ${
                      isSelected
                        ? "border-amber-400/60 bg-amber-400/14 text-amber-200"
                        : "border-white/10 bg-surface-2 text-zinc-200 hover:border-white/25"
                    }`}
                  >
                    <span>{skill}</span>
                    <span className="rounded bg-white/[0.07] px-1.5 py-0.5 text-sm text-text-muted">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Linked project evidence rail */}
      <SpotlightCard interactive={false} className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-sm text-amber-300 uppercase">
              {selectedSkill ? `Evidence: ${selectedSkill}` : "Verified in projects"}
            </p>
            {selectedSkill && (
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="font-mono text-sm text-text-muted underline hover:text-text"
              >
                Reset
              </button>
            )}
          </div>
          <p className="mt-1.5 text-sm text-text-muted">
            {selectedSkill
              ? `Projects in this portfolio with audited source evidence using ${selectedSkill}:`
              : "Select or hover any tool to highlight the repositories and case studies that use it."}
          </p>

          <ul className="mt-4 grid gap-2">
            {projects.map((project) => {
              const active = !selectedSkill || matchingSlugs.has(project.slug);
              return (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm transition-all ${
                      active
                        ? "border-white/14 bg-surface-2 text-text hover:border-white/28"
                        : "border-white/[0.04] bg-transparent text-zinc-600 opacity-45"
                    }`}
                  >
                    <span className="font-medium">{project.title}</span>
                    <span className="font-mono text-sm text-text-muted">
                      {project.category}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </SpotlightCard>
    </div>
  );
}
