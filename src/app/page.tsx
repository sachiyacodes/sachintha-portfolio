import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { HeroScrollEffects } from "@/components/HeroScrollEffects";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectSpotlight } from "@/components/ProjectSpotlight";
import { ProjectMotionLink } from "@/components/ProjectMotionLink";
import { projects } from "@/data/projects";

const siteUrl = process.env.SITE_URL;

export const metadata: Metadata = {
  alternates: siteUrl ? { canonical: "/" } : undefined,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sachintha Wijekoon",
  ...(siteUrl ? { url: siteUrl } : {}),
  jobTitle: "Data Science & Business Analytics Undergraduate",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "General Sir John Kotelawala Defence University",
  },
  knowsAbout: [
    "TypeScript",
    "Next.js",
    "Python",
    "SQL",
    "PostgreSQL",
    "Data Analytics",
    "Statistical Modeling",
    "C# / .NET",
  ],
  sameAs: [
    "https://github.com/sachiyacodes",
    "https://www.linkedin.com/in/sachinthawijekoon/",
  ],
};

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function CameraStudy() {
  return (
    <Image
      className="ud-camera-screenshot"
      src="/images/ud-camera-dashboard-sanitized.png"
      alt="UD Camera dashboard with account identity and business figures obscured"
      width={1818}
      height={865}
      sizes="(max-width: 640px) 92vw, (max-width: 900px) 58vw, 880px"
    />
  );
}

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <SiteHeader />

      <section className="hero shell" id="top" aria-labelledby="hero-title">
        <HeroScrollEffects />
        <div className="hero__layout">
          <div className="hero__copy">
            <div className="hero__eyebrow"><span className="eyebrow-dot" /> DATA SCIENCE <span>·</span> SOFTWARE</div>
            <h1 className="hero__title" id="hero-title">
              <span className="hero__line"><span>I build software</span></span>
              <span className="hero__line hero__line--last"><span>and <em>data products.</em></span></span>
            </h1>
            <div className="hero__bottom">
              <p className="hero__position">Data Science &amp; Business Analytics undergraduate at KDU.</p>
              <p className="hero__intro">I build retail operations software, reproducible analytics and historical prediction tools with TypeScript, Python and SQL.</p>
              <div className="hero__links">
                <Link className="text-link" href="/work">Explore projects <Arrow /></Link>
                <a className="text-link text-link--quiet" href="https://github.com/sachiyacodes" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
                <a className="text-link text-link--quiet" href="mailto:sachiyaonyt@gmail.com">Email <Arrow diagonal /></a>
              </div>
              <nav className="hero__role-links" aria-label="Explore work by focus">
                <span>EXPLORE BY FOCUS</span>
                <a href="#ud-camera-preview">Software systems</a>
                <a href="#commercelab">Data analytics</a>
                <a href="#touchline">ML research</a>
              </nav>
            </div>
          </div>
          <Link className="hero__project-peek" href="/work/ud-camera" aria-label="Read the UD Camera case study; preview image is privacy-redacted">
            <span className="hero__project-peek-top"><span>FLAGSHIP / PRIVATE SOURCE</span><span>01</span></span>
            <Image
              src="/images/ud-camera-dashboard-sanitized.png"
              alt="UD Camera dashboard capture with account identity and business figures obscured"
              width={1818}
              height={865}
              priority
              sizes="(max-width: 640px) 92vw, 460px"
            />
            <span className="hero__project-peek-bottom"><strong>UD Camera</strong><span>RETAIL OPERATIONS</span></span>
            <span className="hero__project-peek-link">Read the case study <Arrow /></span>
          </Link>
        </div>
        <a className="hero__cue" href="#selected-work" aria-label="Scroll to selected work"><span className="hero__cue-line" /><span>SELECTED WORK</span></a>
        <div className="hero__folio" aria-hidden="true"><span>SW</span><span>PORTFOLIO / 2026</span></div>
      </section>

      <section className="work-opening shell" id="selected-work" aria-labelledby="selected-work-title">
        <div className="chapter-label"><span>01</span><span className="chapter-label__rule" /><span>SELECTED WORK</span><span className="chapter-label__year">2024 - 2026</span></div>
        <div className="work-opening__intro">
          <h2 id="selected-work-title">Built around <em>real work.</em></h2>
          <p>A selection of systems and studies shaped by practical problems, careful data work and the details in between.</p>
        </div>

        <article className="project-scene" id="ud-camera-preview">
          <Reveal className="project-scene__copy">
            <div className="project-scene__meta"><span>PROJECT 01</span><span>FULL-STACK SYSTEM</span></div>
            <h3>UD<br /><em>Camera</em></h3>
            <p className="project-scene__summary">A retail operations system built around a difficult workflow: receive stock, track its cost, then allocate it to an invoice with an auditable record.</p>
            <div className="project-scene__tags"><span>Next.js</span><span>TypeScript</span><span>Supabase Auth</span><span>Prisma / PostgreSQL</span></div>
            <ul className="project-scene__proof" aria-label="Verified engineering details">
              <li>Transactional invoice and stock writes</li>
              <li>FIFO and manual batch allocation</li>
              <li>Append-only audit history</li>
            </ul>
            <Link className="text-link project-scene__link" href="/work/ud-camera">Read the engineering case study <Arrow /></Link>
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
          <div className="project-scene__caption" id="project-evidence"><span>01 / Retail operations workflow</span><span>Privacy-redacted dashboard capture</span></div>
        </article>

        <ProjectSpotlight project={projects[1]} />
        <ProjectSpotlight project={projects[2]} reverse />

        <section className="supporting-work" aria-labelledby="supporting-work-title">
          <div className="chapter-label"><span>04</span><span className="chapter-label__rule" /><span>ADDITIONAL PROJECTS</span></div>
          <div className="supporting-work__heading">
            <h3 id="supporting-work-title">More work, <em>clearly told.</em></h3>
            <Link className="text-link" href="/work">Browse all projects <Arrow /></Link>
          </div>
          <div className="supporting-work__list">
            {projects.slice(3).map((project) => (
              <article className="supporting-row" key={project.slug}>
                <span className="supporting-row__number">{project.number}</span>
                <div>
                  <span className="supporting-row__type">{project.category} / {project.type}</span>
                  <h4><Link href={`/work/${project.slug}`}>{project.title}</Link></h4>
                  <p>{project.summary}</p>
                </div>
                <Link href={`/work/${project.slug}`} aria-label={`Read the ${project.title} case study`}><Arrow /></Link>
              </article>
            ))}
          </div>
          <p className="supporting-work__note">Additional case studies include RetailPulse, the LanDrop local-network desktop prerelease, and the Group 22 academic-advisor prototype.</p>
        </section>
      </section>

      <section className="about-strip shell" id="about" aria-labelledby="about-heading">
        <div className="chapter-label"><span>02</span><span className="chapter-label__rule" /><span>ABOUT &amp; CAPABILITIES</span></div>
        <div className="about-strip__body">
          <div className="about-strip__content">
            <h2 className="sr-only" id="about-heading">About Sachintha Wijekoon</h2>
            <p>I study Data Science &amp; Business Analytics at <span>KDU</span>, and enjoy moving between statistical analysis and the software that makes data reliable in practice.</p>
          </div>
          <div className="about-strip__grid">
            <div>
              <span>SOFTWARE &amp; INTERFACES</span>
              <strong>TypeScript, Next.js, React, FastAPI, C# / WPF</strong>
              <p>Transactional server boundaries, schema validation, local-network desktop tooling, and responsive web interfaces.</p>
            </div>
            <div>
              <span>DATA &amp; ANALYTICS</span>
              <strong>Python, Pandas, SQL, PostgreSQL, BigQuery, Streamlit</strong>
              <p>Event normalization, star-schema warehouses, funnel and cohort analysis, and reproducible batch pipelines.</p>
            </div>
            <div>
              <span>MODELING &amp; EVALUATION</span>
              <strong>scikit-learn, SciPy, Time-Split Validation, pytest</strong>
              <p>Chronological backtesting, leakage controls, calibration checks, and honest baseline-vs-challenger promotion gates.</p>
            </div>
          </div>
          <div className="about-strip__links">
            <a className="text-link" href="https://www.linkedin.com/in/sachinthawijekoon/" target="_blank" rel="noreferrer">LinkedIn profile <Arrow diagonal /></a>
            <a className="text-link text-link--quiet" href="https://github.com/sachiyacodes" target="_blank" rel="noreferrer">GitHub repositories <Arrow diagonal /></a>
          </div>
        </div>
      </section>

      <SiteFooter home />
    </main>
  );
}
