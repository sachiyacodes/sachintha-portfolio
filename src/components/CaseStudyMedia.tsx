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
              <img src={item.src} alt={item.alt} loading={index === 0 ? "eager" : "lazy"} />
            </div>
            <figcaption><span>{String(index + 1).padStart(2, "0")} / {item.caption}</span><span>{projectTitle.toUpperCase()}</span></figcaption>
          </figure>
        </Reveal>
      ))}
    </section>
  );
}
