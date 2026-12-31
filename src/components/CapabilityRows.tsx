"use client";

import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projectLook } from "@/data/projectLook";
import { projects } from "@/data/projects";

/* Every project as one line. A preview follows the pointer on desktop. */
export function CapabilityRows() {
  const listRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState<number | null>(null);

  // A project preview follows the pointer and leans into the direction of travel
  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return;
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const x = gsap.quickTo(preview, "x", { duration: 0.55, ease: "power3.out" });
        const y = gsap.quickTo(preview, "y", { duration: 0.55, ease: "power3.out" });
        const rot = gsap.quickTo(preview, "rotation", { duration: 0.6, ease: "power3.out" });
        let placed = false;
        const move = (e: PointerEvent) => {
          const row = (e.target as HTMLElement).closest<HTMLElement>("[data-row]");
          if (!row) return;
          const px = Math.min(e.clientX + 36, window.innerWidth - 380);
          const py = Math.max(90, Math.min(e.clientY - 120, window.innerHeight - 260));
          if (!placed) {
            gsap.set(preview, { x: px, y: py });
            placed = true;
          }
          x(px);
          y(py);
          rot(gsap.utils.clamp(-9, 9, e.movementX * 0.9));
          setActive(Number(row.dataset.row));
        };
        const hide = () => {
          placed = false;
          setActive(null);
        };
        list.addEventListener("pointermove", move);
        list.addEventListener("pointerleave", hide);
        return () => {
          list.removeEventListener("pointermove", move);
          list.removeEventListener("pointerleave", hide);
        };
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="case-study-rows-heading"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6">
        <div data-reveal-scope className="mb-8 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <h2
            id="case-study-rows-heading"
            data-reveal-lines
            className="text-4xl leading-[1.04] font-semibold tracking-[-0.035em] sm:text-6xl"
            style={{ color: "var(--theme-text)" }}
          >
            All nine projects.
          </h2>
          <Link href="/work" data-magnetic className="ed-btn-secondary w-fit">
            Filter and search
          </Link>
        </div>

        <div ref={listRef} data-reveal-scope className="border-b border-black/12">
          {projects.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              data-reveal-block
              data-row={idx}
              className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t border-black/12 py-5 text-[#09090B] sm:py-6"
            >
              <h3 className="text-2xl font-semibold tracking-[-0.03em] transition-[translate,color] duration-300 ease-out group-hover:translate-x-3 group-hover:text-[#C2410C] sm:text-4xl">
                {project.shortTitle}
              </h3>
              <p className="text-base text-[#524B4B] sm:text-lg">{projectLook(project.slug).line}</p>
            </Link>
          ))}
        </div>
      </div>

      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden lg:block"
      >
        <div
          className={`relative h-[220px] w-[340px] overflow-hidden rounded-2xl bg-[#09090B] shadow-[0_28px_60px_-20px_rgba(9,9,11,0.45)] transition-[opacity,scale] duration-300 ease-out ${
            active === null ? "scale-75 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          {projects.map((project, idx) =>
            project.image ? (
              <Image
                key={project.slug}
                src={project.image}
                alt=""
                fill
                sizes="340px"
                className={`object-cover object-left-top transition-opacity duration-200 ${
                  active === idx ? "opacity-100" : "opacity-0"
                }`}
              />
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}
