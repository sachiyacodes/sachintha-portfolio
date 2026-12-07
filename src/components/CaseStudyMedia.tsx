import Image from "next/image";
import type { CaseMedia } from "@/data/caseStudies";
import { Reveal } from "@/components/Reveal";

export function CaseStudyMedia({ media, projectTitle }: { media: CaseMedia[]; projectTitle: string }) {
  if (media.length === 0) {
    return (
      <Reveal className="case-media-reveal">
      <section className="case-media case-media--withheld" aria-label={`${projectTitle} project media status`}>
        <span className="case-media__index">MEDIA / WITHHELD</span>
        <h2>Evidence before interface.</h2>
        <p>No approved application capture is available in this workspace. This space stays free of invented screens until the project can be audited and safe imagery approved.</p>
        <div className="case-media__lines" aria-hidden="true"><span /><span /><span /><span /></div>
      </section>
      </Reveal>
    );
  }

  return (
    <section className={`case-gallery case-gallery--${Math.min(media.length, 3)}`} aria-label={`${projectTitle} media gallery`}>
      {media.map((item, index) => (
        <Reveal className="case-gallery__reveal" key={item.src}>
          <figure className="case-gallery__figure">
            <div className="case-gallery__image">
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                priority={index === 0}
                unoptimized={item.unoptimized}
                sizes={media.length === 1 || (media.length === 3 && index === 0) ? "(max-width: 900px) 94vw, 1280px" : "(max-width: 640px) 94vw, 630px"}
              />
            </div>
            <figcaption><span>{String(index + 1).padStart(2, "0")} / {item.caption}</span><span>{projectTitle.toUpperCase()}</span></figcaption>
          </figure>
        </Reveal>
      ))}
    </section>
  );
}
