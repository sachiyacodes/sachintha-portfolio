import Link from "next/link";

export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer className="site-footer shell" id={home ? "contact" : undefined}>
      <div className="site-footer__top"><span>LET'S TALK</span><span>COLOMBO, SRI LANKA</span></div>
      <a className="site-footer__email" href="mailto:sachiyaonyt@gmail.com">Have something<br /><em>worth building?</em> <span className="arrow" aria-hidden="true">↗</span></a>
      <div className="site-footer__bottom">
        <span>© 2026 Sachintha Wijekoon</span>
        <div><a href="https://github.com/sachiyacodes" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/sachinthawijekoon/" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:sachiyaonyt@gmail.com">Email</a></div>
        {home ? <span>DATA / SOFTWARE / NOTES</span> : <Link href="/">Back home ↑</Link>}
      </div>
    </footer>
  );
}
