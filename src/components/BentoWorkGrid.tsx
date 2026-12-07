import { ArrowRight, ArrowUpRight, Lock, Network } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal, SpotlightCard } from "@/components/Reveal";
import { Badge, Chip } from "@/components/ui/primitives";
import type { PortfolioProject } from "@/data/projects";

function ProjectMedia({
  project,
  priority = false,
  sizes,
}: {
  project: PortfolioProject;
  priority?: boolean;
  sizes: string;
}) {
  if (project.image) {
    return (
      <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0C0C0F]">
        <Image
          src={project.image}
          alt={project.imageAlt ?? `${project.title} project screenshot`}
          width={project.imageWidth ?? 1440}
          height={project.imageHeight ?? 1000}
          priority={priority}
          sizes={sizes}
          className="media-dezoom block h-auto w-full object-cover object-top"
        />
        {project.imageNote && (
          <div className="border-t border-white/[0.08] bg-black/50 px-3.5 py-2 font-mono text-sm text-text-muted">
            {project.imageNote}
          </div>
        )}
      </div>
    );
  }

  /* Screenshotless protocol specification panel (used for LanDrop — zero fabricated UI) */
  if (project.protocolPreview) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0C0C0F] p-4">
        <div className="mb-3 flex items-center justify-between border-b border-white/[0.08] pb-2.5 font-mono text-sm text-text-muted">
          <span className="inline-flex items-center gap-1.5 text-violet-300">
            <Network className="h-4 w-4" aria-hidden="true" />
            PROTOCOL CONSTANTS
          </span>
          <span>NO UI SCREENSHOT IN REPO</span>
        </div>
        <ul className="grid gap-2.5">
          {project.protocolPreview.map((row) => (
            <li
              key={row.label}
              className="rounded-lg border border-white/[0.07] bg-surface px-3 py-2.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-sm text-text-muted">{row.label}</span>
                <span className="font-mono text-sm font-semibold text-text">
                  {row.value}
                </span>
              </div>
              <p className="mt-1 text-sm text-text-muted">{row.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return null;
}

export function BentoWorkGrid({ projects }: { projects: PortfolioProject[] }) {
  const [touchline, retailpulse, udCamera, ...breadth] = projects;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Row 1: Primary ML Lead (Touchline, 7 cols) + Analytics Lead (RetailPulse, 5 cols) */}
      {[
        { project: touchline, span: "lg:col-span-7", priority: true, sizes: "(max-width: 1024px) 94vw, 680px" },
        { project: retailpulse, span: "lg:col-span-5", priority: false, sizes: "(max-width: 1024px) 94vw, 480px" },
      ].map(({ project, span, priority, sizes }, idx) => (
        <Reveal key={project.slug} delay={idx * 0.06} className={span}>
          <SpotlightCard interactive className="group flex h-full flex-col justify-between p-5 sm:p-6">
            <div>
              {/* Top metadata + status badges */}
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

              <h3 className="mt-3 text-2xl font-bold tracking-tight text-text">
                <Link
                  href={`/work/${project.slug}`}
                  className="hover:underline focus-visible:underline"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-1 font-mono text-sm text-text-muted">{project.type}</p>
              <p className="mt-3 text-base text-zinc-200">{project.summary}</p>

              {project.proof && (
                <p
                  className="mt-3 border-l-2 pl-3 text-sm text-text-muted"
                  style={{ borderColor: project.accentHex }}
                >
                  {project.proof}
                </p>
              )}

              {/* Verified stats strip */}
              <dl className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {project.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/[0.07] bg-surface-2/70 px-3 py-2.5"
                  >
                    <dd className="font-mono text-lg font-bold text-text">
                      {stat.value}
                    </dd>
                    <dt className="mt-0.5 text-sm text-text-muted">{stat.label}</dt>
                  </div>
                ))}
              </dl>

              {/* Real screenshot showcase */}
              <div className="mt-5">
                <Link
                  href={`/work/${project.slug}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="block"
                >
                  <ProjectMedia project={project} priority={priority} sizes={sizes} />
                </Link>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.08]">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Chip key={tech}>{tech}</Chip>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-text transition-colors group-hover:text-amber-300"
                >
                  <span>View case study</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-1 font-mono text-sm text-text-muted transition-colors hover:text-text"
                  >
                    <span>Source</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      ))}

      {/* Row 2: UD Camera — Supporting Software Engineering Proof (full 12-col horizontal split bento) */}
      <Reveal delay={0.1} className="lg:col-span-12">
        <SpotlightCard interactive className="group grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="font-mono text-sm font-medium"
                style={{ color: udCamera.accentHex }}
              >
                {udCamera.number} · SOFTWARE ENGINEERING PROOF
              </span>
              <div className="flex flex-wrap gap-1.5">
                {udCamera.badges.map((b) => (
                  <Badge key={b.label} tone={b.tone}>
                    {b.label}
                  </Badge>
                ))}
              </div>
            </div>

            <h3 className="mt-3 text-2xl font-bold tracking-tight text-text">
              <Link href={`/work/${udCamera.slug}`} className="hover:underline">
                {udCamera.title}
              </Link>
            </h3>
            <p className="mt-1 font-mono text-sm text-text-muted">{udCamera.type}</p>
            <p className="mt-3 text-base text-zinc-200">{udCamera.summary}</p>
            {udCamera.proof && (
              <p
                className="mt-3 border-l-2 pl-3 text-sm text-text-muted"
                style={{ borderColor: udCamera.accentHex }}
              >
                {udCamera.proof}
              </p>
            )}

            <dl className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {udCamera.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/[0.07] bg-surface-2/70 px-3 py-2"
                >
                  <dd className="font-mono text-base font-bold text-text">
                    {stat.value}
                  </dd>
                  <dt className="mt-0.5 text-sm text-text-muted">{stat.label}</dt>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {udCamera.stack.map((tech) => (
                <Chip key={tech}>{tech}</Chip>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
              <Link
                href={`/work/${udCamera.slug}`}
                className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-text transition-colors hover:text-amber-300"
              >
                <span>View engineering case study</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-1.5 font-mono text-sm text-text-muted">
                <Lock className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                Private repository
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Link
              href={`/work/${udCamera.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className="block"
            >
              <ProjectMedia
                project={udCamera}
                sizes="(max-width: 1024px) 94vw, 660px"
              />
            </Link>
          </div>
        </SpotlightCard>
      </Reveal>

      {/* Row 3: Breadth Tier — CommerceLab, LanDrop, KDU Academic Advisor (3 x 4 cols) */}
      {breadth.map((project, idx) => (
        <Reveal key={project.slug} delay={0.05 * (idx + 1)} className="lg:col-span-4">
          <SpotlightCard interactive className="group flex h-full flex-col justify-between p-5">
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

              <h3 className="mt-2.5 text-xl font-bold tracking-tight text-text">
                <Link href={`/work/${project.slug}`} className="hover:underline">
                  {project.title}
                </Link>
              </h3>
              <p className="mt-1 font-mono text-sm text-text-muted">{project.type}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
                {project.summary}
              </p>

              <div className="mt-4">
                <ProjectMedia
                  project={project}
                  sizes="(max-width: 1024px) 94vw, 360px"
                />
              </div>
            </div>

            <div className="mt-4 border-t border-white/[0.08] pt-3.5">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Chip key={tech}>{tech}</Chip>
                ))}
              </div>
              <p className="mt-2.5 text-sm text-text-muted">{project.caveat}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-text transition-colors hover:text-sky-300"
                >
                  <span>Case study</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                <div className="flex items-center gap-3">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center gap-1 font-mono text-sm text-emerald-300 hover:underline"
                    >
                      <span>Live demo</span>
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
                      <span>Repo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  );
}
