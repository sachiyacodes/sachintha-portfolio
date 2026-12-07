"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { categories, projects, type ProjectCategory } from "@/data/projects";

type Filter = "All work" | ProjectCategory;
const filters: Filter[] = ["All work", ...categories];

export function ProjectIndex() {
  const [active, setActive] = useState<Filter>("All work");
  const visible = useMemo(() => projects.filter((project) => active === "All work" || project.category === active), [active]);

  return (
    <>
      <div className="work-index__filters" role="group" aria-label="Filter projects by type">
        {filters.map((filter) => (
          <button key={filter} type="button" aria-pressed={active === filter} onClick={() => setActive(filter)}>{filter}</button>
        ))}
      </div>
      {visible.length ? (
        <div className="work-index__list">
          {visible.map((project) => (
            <article className="work-row" key={project.slug}>
              <span className="work-row__number">{project.number}</span>
              <div className="work-row__main">
                <div className="work-row__top"><span>{project.category} / {project.type}</span><span>{project.stack.slice(0, 3).join(" · ")}</span></div>
                <h2><Link href={`/work/${project.slug}`}>{project.title}</Link></h2>
                <p>{project.summary}</p>
                {project.caveat && <small>{project.caveat}</small>}
              </div>
              <Link className="work-row__link" href={`/work/${project.slug}`}>
                Read case study<span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="work-index__empty">No projects in this group yet. Choose another filter to keep exploring.</p>
      )}
      <p className="work-index__count">{visible.length.toString().padStart(2, "0")} PROJECTS SHOWN</p>
    </>
  );
}
