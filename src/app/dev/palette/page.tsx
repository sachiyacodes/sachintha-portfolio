import { notFound } from "next/navigation";
import { PaletteLab } from "@/components/PaletteLab";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function PalettePage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="palette-page">
      <header className="site-header shell">
        <a className="site-header__name" href="/">Sachintha Wijekoon<span className="site-header__dot">.</span></a>
        <span className="palette-page__badge">DEV ONLY</span>
        <ThemeToggle />
      </header>
      <PaletteLab />
    </main>
  );
}
