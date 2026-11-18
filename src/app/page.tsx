import { Reveal } from "@/components/Reveal";
import { HeroScrollEffects } from "@/components/HeroScrollEffects";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectSpotlight } from "@/components/ProjectSpotlight";
import { ProjectMotionLink } from "@/components/ProjectMotionLink";
import { projects } from "@/data/projects";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function CameraStudy() {
  return (
    <img
      className="ud-camera-screenshot"
      src="/images/ud-camera-dashboard-sanitized.png"
      alt="UD Camera dashboard with account details and business figures obscured"
    />
  );
}
export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="hero shell" id="top" aria-labelledby="hero-title">
        <HeroScrollEffects />
        <div className="hero__eyebrow"><span className="eyebrow-dot" /> FIELDNOTES / SW <span>·</span> DATA ↔ SOFTWARE</div>
        <h1 className="hero__title" id="hero-title">
          <span className="hero__line"><span>I build systems</span></span>
          <span className="hero__line"><span>that make data</span></span>
          <span className="hero__line hero__line--last"><span><em>useful.</em></span></span>
        </h1>
        <div className="hero__bottom">
          <p className="hero__intro">I’m Sachintha Wijekoon — a data science and business analytics undergraduate building practical software and analytics products.</p>
          <div className="hero__links">
            <a className="text-link" href="/work">Explore selected work <Arrow /></a>
            <a className="text-link text-link--quiet" href="https://github.com/sachiyacodes" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
          </div>
        </div>
        <a className="hero__project-peek" href="#ud-camera-preview" aria-label="Scroll to the UD Camera project preview">
          <span className="hero__project-peek-top"><span>PROJECT 01 · FLAGSHIP</span><span aria-hidden="true">↗</span></span>
          <span className="hero__project-peek-art" aria-hidden="true"><i className="hero__project-peek-lens" /><span>LOCAL LAYOUT STUDY</span></span>
          <span className="hero__project-peek-bottom"><strong>UD <em>Camera</em></strong><span>RETAIL OPERATIONS</span></span>
        </a>
        <a className="hero__cue" href="#selected-work" aria-label="Scroll to selected work"><span className="hero__cue-line" /><span>SCROLL TO EXPLORE</span></a>
        <div className="hero__folio" aria-hidden="true"><span>SW</span><span>01 / 2026</span></div>
      </section>

      <section className="work-opening shell" id="selected-work" aria-labelledby="selected-work-title">
        <div className="chapter-label"><span>01</span><span className="chapter-label__rule" /><span>SELECTED WORK</span><span className="chapter-label__year">2024 — 2026</span></div>
        <div className="work-opening__intro">
          <h2 id="selected-work-title">Built around <em>real work.</em></h2>
          <p>A selection of systems and studies shaped by practical problems, careful data work and the details in between.</p>
        </div>

        <article className="project-scene" id="ud-camera-preview">
          <Reveal className="project-scene__copy">
            <div className="project-scene__meta"><span>PROJECT 01</span><span>FULL-STACK SYSTEM</span></div>
            <h3>UD<br /><em>Camera</em></h3>
            <p className="project-scene__summary">A retail operations system for the everyday work behind a camera store — from stock and purchasing to checkout.</p>
            <div className="project-scene__tags"><span>Next.js</span><span>TypeScript</span><span>PostgreSQL</span></div>
            <a className="text-link project-scene__link" href="#project-evidence">Explore the project preview <Arrow /></a>
          </Reveal>
          <Reveal className="project-scene__media">
            <ProjectMotionLink
              className="project-spotlight__image-link ud-camera-motion-link"
              href="/work/ud-camera"
              ariaLabel="Open the UD Camera case study; dashboard details are obscured for privacy"
              label="OPEN CASE STUDY"
            >
              <CameraStudy />
            </ProjectMotionLink>
          </Reveal>
          <div className="project-scene__caption" id="project-evidence"><span>01 / A system shaped around retail workflows</span><span>Privacy-redacted product screenshot</span></div>
        </article>

        <div className="project-note">
          <span className="project-note__index">A NOTE ON THE PREVIEW</span>
          <p>This is a real UD Camera dashboard capture with account identity, exact figures, chart values, and dates obscured for privacy.</p>
        </div>

        <ProjectSpotlight project={projects[1]} />
        <ProjectSpotlight project={projects[2]} reverse />

        <section className="supporting-work" aria-labelledby="supporting-work-title">
          <div className="chapter-label"><span>04</span><span className="chapter-label__rule" /><span>MORE IN THE FIELDNOTES</span></div>
          <div className="supporting-work__heading">
            <h3 id="supporting-work-title">Other things <em>in motion.</em></h3>
            <a className="text-link" href="/work">Browse all projects <Arrow /></a>
          </div>
          <div className="supporting-work__list">
            {projects.slice(3).map((project) => (
              <article className="supporting-row" key={project.slug}>
                <span className="supporting-row__number">{project.number}</span>
                <div><span className="supporting-row__type">{project.category} / {project.type}</span><h4>{project.title}</h4><p>{project.summary}</p></div>
                <a href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.hrefLabel}: ${project.title}`}><Arrow diagonal /></a>
              </article>
            ))}
          </div>
          <p className="supporting-work__note">The academic advisor is a group educational prototype. LanDrop is a prerelease, and its transfers are not end-to-end encrypted.</p>
        </section>
      </section>

      <section className="about-strip shell" id="about">
        <div className="chapter-label"><span>02</span><span className="chapter-label__rule" /><span>ABOUT</span></div>
        <div className="about-strip__content"><p>I study Data Science &amp; Business Analytics at <span>KDU</span>, and enjoy moving between analysis and the software that helps people use it.</p><a className="text-link" href="https://www.linkedin.com/in/sachinthawijekoon/" target="_blank" rel="noreferrer">More about me <Arrow diagonal /></a></div>
      </section>

      <SiteFooter home />
    </main>
  );
}
