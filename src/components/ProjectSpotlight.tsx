import Image from "next/image";
import type { PortfolioProject } from "@/data/projects";
import { Reveal } from "@/components/Reveal";
import { ProjectMotionLink } from "@/components/ProjectMotionLink";

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>;
}

export function ProjectSpotlight({ project, reverse = false }: { project: PortfolioProject; reverse?: boolean }) {
  if (!project.image) return null;

  return (
    <article className={`project-spotlight${reverse ? " project-spotlight--reverse" : ""}`} id={project.slug}>
      <Reveal className="project-spotlight__copy">
        <div className="project-scene__meta"><span>PROJECT {project.number}</span><span>{project.type.toUpperCase()}</span></div>
        <h3>{project.shortTitle === "CommerceLab" ? <>Commerce<em>Lab</em></> : <>Touch<em>line</em></>}</h3>
        <p className="project-scene__summary">{project.summary}</p>
        {project.proof && <p className="project-spotlight__proof">{project.proof}</p>}
        <div className="project-scene__tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        {project.caveat && <p className="project-spotlight__caveat">{project.caveat}</p>}
        <ProjectMotionLink className="text-link project-scene__link" href={`/work/${project.slug}`}>Read the case study <Arrow /></ProjectMotionLink>
      </Reveal>
      <Reveal className="project-spotlight__media">
        <ProjectMotionLink className="project-spotlight__image-link" href={`/work/${project.slug}`} ariaLabel={`Read the ${project.title} case study`} label="OPEN CASE STUDY">
          <Image
            src={project.image}
            alt={project.imageAlt ?? "Project interface screenshot"}
            width={project.imageWidth ?? 1440}
            height={project.imageHeight ?? 1000}
            sizes="(max-width: 640px) 92vw, (max-width: 900px) 58vw, 860px"
          />
        </ProjectMotionLink>
        <div className="project-spotlight__image-note"><span>{project.imageNote}</span><span>OPEN PROJECT <Arrow /></span></div>
      </Reveal>
      <div className="project-spotlight__caption"><span>{project.number} / {project.category}</span><span>{project.imageNote}</span></div>
    </article>
  );
}
