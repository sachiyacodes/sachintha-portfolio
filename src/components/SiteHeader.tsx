import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export function SiteHeader() {
  return (
    <header className="site-header shell">
      <Link className="site-header__name" href="/" aria-label="Sachintha Wijekoon, home">Sachintha Wijekoon<span className="site-header__dot">.</span></Link>
      <nav className="site-nav" aria-label="Main navigation">
        <Link href="/work">Work</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
      <ThemeToggle />
    </header>
  );
}
