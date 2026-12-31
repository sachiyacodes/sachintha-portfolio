"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { projectLook } from "@/data/projectLook";
import { projects } from "@/data/projects";
import { resumeData } from "@/data/resume";

/* Résumé wording on the left, project tag wording on the right, where they differ */
const TAG: Record<string, string> = { pandas: "Pandas", "C#": "C# / .NET", ".NET / WPF": "C# / .NET" };

function usedIn(skill: string) {
  const tag = TAG[skill] ?? skill;
  return projects.filter((p) => p.skillTags.includes(tag) || p.stack.includes(tag)).map((p) => p.slug);
}

export function SkillsAndProjects() {
  const reduced = useReducedMotion();
  const [skill, setSkill] = useState<string | null>(null);
  const matches = skill ? usedIn(skill) : null;

  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">What I use</h2>
        <p aria-live="polite" className="mt-3 text-base text-[#524B4B]">
          {skill && matches
            ? `${skill}: used in ${matches.length} ${matches.length === 1 ? "project" : "projects"}.`
            : "Pick a skill to see where I used it."}
        </p>
        <div className="mt-6 grid gap-5">
          {resumeData.skillGroups.map((group) => (
            <div key={group.category}>
              <h3 className="text-base font-semibold">{group.category}</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const on = skill === item;
                  return (
                    <li key={item}>
                      {usedIn(item).length > 0 ? (
                        <motion.button
                          type="button"
                          aria-pressed={on}
                          onClick={() => setSkill(on ? null : item)}
                          whileHover={reduced ? undefined : { y: -3 }}
                          whileTap={reduced ? undefined : { scale: 0.94 }}
                          transition={{ type: "spring", stiffness: 500, damping: 15 }}
                          className={`min-h-10 cursor-pointer rounded-full px-4 text-sm font-semibold transition-colors ${
                            on ? "bg-[#C2410C] text-white" : "bg-[#FCE1C4] text-[#09090B] hover:bg-[#FBC98B]"
                          }`}
                        >
                          {item}
                        </motion.button>
                      ) : (
                        <span className="inline-flex min-h-10 items-center rounded-full border border-black/15 px-4 text-sm font-medium text-[#383230]">
                          {item}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">What I made</h2>
        <ul className="mt-5">
          {projects.map((p) => {
            const lit = !matches || matches.includes(p.slug);
            return (
              <motion.li
                key={p.slug}
                initial={false}
                animate={{ opacity: lit ? 1 : 0.3, x: matches && lit && !reduced ? 10 : 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="border-t border-black/10 last:border-b"
              >
                <Link
                  href={`/work/${p.slug}`}
                  className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4"
                >
                  <span className="text-xl font-semibold tracking-[-0.02em] transition-colors group-hover:text-[#C2410C] sm:text-2xl">
                    {p.shortTitle}
                  </span>
                  <span className="text-base text-[#524B4B]">{projectLook(p.slug).line}</span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
