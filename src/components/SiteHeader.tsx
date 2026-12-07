"use client";

import * as Dialog from "@radix-ui/react-dialog";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { RESUME_PDF_PATH } from "@/data/resume";

type MenuPanelId = "projects" | "resources";

type MegaCard = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  external?: boolean;
  icon: "graph" | "demos" | "resume" | "ml" | "sql" | "pos";
};

const MEGA_PANELS: Record<MenuPanelId, { heading: string; cards: MegaCard[] }> = {
  projects: {
    heading: "Audited Engineering & Data Case Studies",
    cards: [
      {
        id: "proj-ml",
        eyebrow: "01 · Probabilistic ML",
        title: "Touchline — EPL Probabilities",
        description:
          "6,080 Premier League matches evaluated out-of-time with frozen temperature calibration and locked 2025/26 confirmation gates.",
        href: "/work/touchline",
        icon: "ml",
      },
      {
        id: "proj-sql",
        eyebrow: "02 · Warehouse & Forecasting",
        title: "RetailPulse — Star Schema & Holdout",
        description:
          "522,504 cleaned UCI lines reconciled atomically across 14 PostgreSQL views and a 14-day untouched temporal holdout.",
        href: "/work/retailpulse",
        icon: "sql",
      },
      {
        id: "proj-pos",
        eyebrow: "03–06 · Full Project Index",
        title: "UD Camera, CommerceLab & LanDrop",
        description:
          "Explore deadlock-safe retail POS invoicing, GA4 event analytics, C# LAN streaming, and all 6 case studies.",
        href: "/work",
        icon: "pos",
      },
    ],
  },
  resources: {
    heading: "Interactive Explorers, Résumé & Source Proofs",
    cards: [
      {
        id: "res-graph",
        eyebrow: "Interactive Explorers",
        title: "Live Confirmation & Holdout Demos",
        description:
          "Inspect 380 locked 2025/26 Premier League predictions and 56-day daily GBP revenue folds directly in your browser.",
        href: "/work/touchline#interactive-demo",
        icon: "demos",
      },
      {
        id: "res-resume",
        eyebrow: "1-Page ATS Document",
        title: "Technical Résumé & PDF",
        description:
          "Single-column technical résumé verified against commit-pinned evaluation reports, ready to read online or download.",
        href: "/resume",
        icon: "resume",
      },
      {
        id: "res-github",
        eyebrow: "Public Repositories",
        title: "GitHub (@sachiyacodes)",
        description:
          "Browse tagged source releases, SQL warehouse definitions, walk-forward model reports, and automated CI checks.",
        href: "https://github.com/sachiyacodes",
        external: true,
        icon: "graph",
      },
    ],
  },
};

function MegaCardIcon({
  kind,
  hovered,
}: {
  kind: MegaCard["icon"];
  hovered: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      className={`mega-card-icon h-9 w-9 shrink-0 overflow-visible ${hovered ? "is-drawing" : ""}`}
    >
      {kind === "ml" && (
        <>
          <polygon
            points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            pathLength={1}
            className="mega-icon-stroke"
          />
          <circle
            cx="18"
            cy="18"
            r="4.2"
            fill="none"
            stroke="#EA580C"
            strokeWidth="1.5"
            pathLength={1}
            className="mega-icon-accent"
          />
          <path
            d="M18 7.5 V13.8 M27 23 L21.7 20 M9 23 L14.3 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            pathLength={1}
            className="mega-icon-detail"
          />
        </>
      )}
      {kind === "sql" && (
        <>
          <rect
            x="5"
            y="6"
            width="26"
            height="7"
            rx="2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            pathLength={1}
            className="mega-icon-stroke"
          />
          <rect
            x="5"
            y="15.5"
            width="26"
            height="7"
            rx="2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            pathLength={1}
            className="mega-icon-detail"
          />
          <path
            d="M7 29 L14 25.5 L21 27.5 L29 23.5"
            fill="none"
            stroke="#EA580C"
            strokeWidth="1.6"
            strokeLinecap="round"
            pathLength={1}
            className="mega-icon-accent"
          />
        </>
      )}
      {kind === "pos" && (
        <>
          <rect
            x="5"
            y="5"
            width="11"
            height="11"
            rx="2.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            pathLength={1}
            className="mega-icon-stroke"
          />
          <rect
            x="20"
            y="5"
            width="11"
            height="11"
            rx="2.5"
            fill="none"
            stroke="#EA580C"
            strokeWidth="1.5"
            pathLength={1}
            className="mega-icon-accent"
          />
          <rect
            x="5"
            y="20"
            width="26"
            height="11"
            rx="2.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            pathLength={1}
            className="mega-icon-detail"
          />
        </>
      )}
      {kind === "demos" && (
        <>
          <path
            d="M5 26 L12 18 L18 21 L25 11 L31 14"
            fill="none"
            stroke="#EA580C"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            className="mega-icon-accent"
          />
          <rect
            x="4"
            y="5"
            width="28"
            height="26"
            rx="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            pathLength={1}
            className="mega-icon-stroke"
          />
          <circle cx="25" cy="11" r="2.2" fill="#EA580C" />
        </>
      )}
      {kind === "resume" && (
        <>
          <path
            d="M9 4.5 H22 L28 10.5 V31.5 H9 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
            pathLength={1}
            className="mega-icon-stroke"
          />
          <path
            d="M22 4.5 V10.5 H28"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            pathLength={1}
            className="mega-icon-detail"
          />
          <path
            d="M13 17 H23 M13 22 H23 M13 27 H19"
            fill="none"
            stroke="#EA580C"
            strokeWidth="1.5"
            strokeLinecap="round"
            pathLength={1}
            className="mega-icon-accent"
          />
        </>
      )}
      {kind === "graph" && (
        <>
          <polygon
            points="18,6 28,12 28,24 18,30 8,24 8,12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            pathLength={1}
            className="mega-icon-stroke"
          />
          <path
            d="M14 21 L22 13 M16.5 13 H22 V18.5"
            fill="none"
            stroke="#EA580C"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            className="mega-icon-accent"
          />
        </>
      )}
    </svg>
  );
}

export function SiteHeader({ forceDark = false }: { forceDark?: boolean }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuPanelId | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement | null>(null);
  const navBarRef = useRef<HTMLDivElement | null>(null);
  const padRef = useRef<HTMLSpanElement | null>(null);
  const dropdownShellRef = useRef<HTMLElement | null>(null);
  const dropdownPanelRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const padVisibleRef = useRef(false);
  const keyboardModeRef = useRef(false);
  const prevMenuRef = useRef<MenuPanelId | null>(null);

  // Track keyboard vs pointer modality so .nav_links_pad only responds to focus in keyboard mode
  useEffect(() => {
    gsap.registerPlugin(Flip, ScrollTrigger);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab" || e.key.startsWith("Arrow")) {
        keyboardModeRef.current = true;
      }
      if (e.key === "Escape") {
        setActiveMenu(null);
      }
    };
    const onPointerDown = () => {
      keyboardModeRef.current = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  // [SRC-VERIFIED] Scroll-direction auto-hide / show: 500ms power3.out once scrollY > nav.offsetHeight
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let lastScrollY = window.scrollY;
    let hidden = false;

    const onScroll = () => {
      const y = window.scrollY;
      const navH = header.offsetHeight || 72;
      const delta = y - lastScrollY;

      if (y <= navH || mobileOpen || activeMenu) {
        if (hidden) {
          hidden = false;
          gsap.to(header, {
            yPercent: 0,
            duration: 0.5,
            ease: "power3.out",
            overwrite: "auto",
          });
        }
      } else if (delta > 8 && !hidden) {
        hidden = true;
        gsap.to(header, {
          yPercent: -115,
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        });
      } else if (delta < -5 && hidden) {
        hidden = false;
        gsap.to(header, {
          yPercent: 0,
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
      lastScrollY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [mobileOpen, activeMenu]);

  // [SRC-VERIFIED] Gliding .nav_links_pad using GSAP Flip (200ms enter/leave, 400ms item-to-item glide)
  const movePadTo = useCallback((target: HTMLElement | null) => {
    const pad = padRef.current;
    const nav = navBarRef.current;
    if (!pad || !nav) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!target) {
      padVisibleRef.current = false;
      gsap.to(pad, {
        opacity: 0,
        duration: reduced ? 0.01 : 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
      return;
    }

    const navRect = nav.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const nextLeft = targetRect.left - navRect.left;
    const nextTop = targetRect.top - navRect.top;

    if (!padVisibleRef.current || reduced) {
      padVisibleRef.current = true;
      gsap.set(pad, {
        x: nextLeft,
        y: nextTop,
        width: targetRect.width,
        height: targetRect.height,
      });
      gsap.to(pad, {
        opacity: 1,
        duration: reduced ? 0.01 : 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
      return;
    }

    const state = Flip.getState(pad);
    gsap.set(pad, {
      x: nextLeft,
      y: nextTop,
      width: targetRect.width,
      height: targetRect.height,
    });
    Flip.from(state, {
      duration: 0.4,
      ease: "power3.out",
      overwrite: true,
    });
    gsap.to(pad, { opacity: 1, duration: 0.18, overwrite: "auto" });
  }, []);

  const cancelCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleCloseMenu = useCallback(() => {
    cancelCloseTimer();
    // [SRC-VERIFIED] 80ms grace window before 250ms power2.out close
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 80);
  }, [cancelCloseTimer]);

  const openMenu = useCallback(
    (panel: MenuPanelId, triggerEl?: HTMLElement | null) => {
      cancelCloseTimer();
      if (triggerEl) movePadTo(triggerEl);
      setActiveMenu(panel);
    },
    [cancelCloseTimer, movePadTo],
  );

  // [SRC-VERIFIED] Mega-menu open (450ms expo.out) / panel-to-panel morph (500ms expo.out) / close (250ms power2.out)
  useEffect(() => {
    const shell = dropdownShellRef.current;
    const panel = dropdownPanelRef.current;
    if (!shell || !panel) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prev = prevMenuRef.current;
    prevMenuRef.current = activeMenu;

    if (!activeMenu) {
      gsap.to(shell, {
        opacity: 0,
        y: -6,
        scale: 0.985,
        duration: reduced ? 0.01 : 0.25,
        ease: "power2.out",
        overwrite: "auto",
        onComplete: () => {
          gsap.set(shell, { pointerEvents: "none", visibility: "hidden" });
        },
      });
      return;
    }

    gsap.set(shell, { pointerEvents: "auto", visibility: "visible" });
    const cards = panel.querySelectorAll<HTMLElement>("[data-mega-card]");

    if (!prev) {
      // First open: 450ms expo.out + 30ms card stagger after 50ms delay
      gsap.fromTo(
        shell,
        { opacity: 0, y: -8, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: reduced ? 0.01 : 0.45,
          ease: "expo.out",
          overwrite: "auto",
        },
      );
      if (cards.length && !reduced) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            delay: 0.05,
            stagger: 0.03,
            ease: "expo.out",
            overwrite: "auto",
          },
        );
      }
    } else if (prev !== activeMenu && !reduced) {
      // Panel-to-panel morph: 500ms expo.out directional shift
      const dir = activeMenu === "resources" ? 16 : -16;
      gsap.fromTo(
        cards,
        { opacity: 0.35, x: dir },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.025,
          ease: "expo.out",
          overwrite: "auto",
        },
      );
    }
  }, [activeMenu]);

  // Close menus on route change
  useEffect(() => {
    if (pathname) {
      setActiveMenu(null);
      setMobileOpen(false);
    }
  }, [pathname]);

  // Hover enter/leave attached via DOM refs so semantic containers avoid static-element handler lint
  useEffect(() => {
    const header = headerRef.current;
    const shell = dropdownShellRef.current;
    const onHeaderLeave = () => {
      movePadTo(null);
      scheduleCloseMenu();
    };
    header?.addEventListener("mouseleave", onHeaderLeave);
    shell?.addEventListener("mouseenter", cancelCloseTimer);
    shell?.addEventListener("mouseleave", scheduleCloseMenu);
    return () => {
      header?.removeEventListener("mouseleave", onHeaderLeave);
      shell?.removeEventListener("mouseenter", cancelCloseTimer);
      shell?.removeEventListener("mouseleave", scheduleCloseMenu);
    };
  }, [cancelCloseTimer, movePadTo, scheduleCloseMenu]);

  const currentPanel = activeMenu ? MEGA_PANELS[activeMenu] : MEGA_PANELS.projects;

  const themeClass = forceDark ? "u-theme-dark" : "";

  return (
    <header
      ref={headerRef}
      onFocusCapture={() => {
        if (headerRef.current) {
          gsap.to(headerRef.current, { yPercent: 0, duration: 0.25, overwrite: "auto" });
        }
      }}
      className={`sticky top-0 z-50 px-3 pt-3 sm:px-6 ${themeClass}`}
    >
      <div className="relative mx-auto w-full max-w-[1280px]">
        <div
          className="flex h-[58px] w-full items-center justify-between gap-3 rounded-2xl border px-3.5 backdrop-blur-xl sm:px-5"
          style={{
            backgroundColor: "var(--theme-nav-bg)",
            borderColor: "var(--theme-border)",
            color: "var(--theme-text)",
          }}
        >
          {/* Left Precision Geometric Wordmark */}
          <Link
            href="/"
            className="group inline-flex min-h-10 items-center gap-2.5 font-sans text-sm font-semibold tracking-tight"
            style={{ color: "var(--theme-text)" }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 36 28"
              className="h-5 w-auto transition-transform duration-300 group-hover:scale-105"
            >
              <path d="M3 3 H10 L8 9 H1 Z" fill="#EA580C" />
              <path d="M2 12 H9 L11 25 H4 Z" fill="currentColor" />
              <path
                d="M14 3 H23.5 C30 3 34 7.5 34 14 C34 20.5 30 25 23.5 25 H14 Z"
                fill="currentColor"
              />
            </svg>
            <span className="tracking-[-0.02em] uppercase">Sachintha</span>
          </Link>

          {/* Center Desktop Navigation with Gliding GSAP Flip Pad */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center lg:flex"
          >
            <div
              ref={navBarRef}
              className="relative flex items-center gap-0.5 py-1"
            >
              <span
                ref={padRef}
                aria-hidden="true"
                className="nav_links_pad pointer-events-none absolute top-0 left-0 rounded-xl opacity-0"
                style={{ backgroundColor: "var(--theme-nav-pad)" }}
              />

              <Link
                href="/#pipeline"
                onMouseEnter={(e) => {
                  cancelCloseTimer();
                  setActiveMenu(null);
                  movePadTo(e.currentTarget);
                }}
                onFocus={(e) => {
                  if (keyboardModeRef.current) movePadTo(e.currentTarget);
                }}
                className="relative z-10 inline-flex h-9 items-center rounded-xl px-3.5 text-sm font-medium transition-opacity"
                style={{ color: "var(--theme-text)" }}
              >
                Pipeline
              </Link>

              <Link
                href="/#capabilities"
                onMouseEnter={(e) => {
                  cancelCloseTimer();
                  setActiveMenu(null);
                  movePadTo(e.currentTarget);
                }}
                onFocus={(e) => {
                  if (keyboardModeRef.current) movePadTo(e.currentTarget);
                }}
                className="relative z-10 inline-flex h-9 items-center rounded-xl px-3.5 text-sm font-medium transition-opacity"
                style={{ color: "var(--theme-text)" }}
              >
                Capabilities
              </Link>

              <button
                type="button"
                aria-expanded={activeMenu === "projects"}
                aria-controls="nav-mega-dropdown"
                onMouseEnter={(e) => openMenu("projects", e.currentTarget)}
                onClick={(e) => {
                  if (activeMenu === "projects") setActiveMenu(null);
                  else openMenu("projects", e.currentTarget);
                }}
                onFocus={(e) => {
                  if (keyboardModeRef.current) movePadTo(e.currentTarget);
                }}
                className="relative z-10 inline-flex h-9 items-center gap-1 rounded-xl px-3.5 text-sm font-medium"
                style={{ color: "var(--theme-text)" }}
              >
                <span>Projects</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    activeMenu === "projects" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <button
                type="button"
                aria-expanded={activeMenu === "resources"}
                aria-controls="nav-mega-dropdown"
                onMouseEnter={(e) => openMenu("resources", e.currentTarget)}
                onClick={(e) => {
                  if (activeMenu === "resources") setActiveMenu(null);
                  else openMenu("resources", e.currentTarget);
                }}
                onFocus={(e) => {
                  if (keyboardModeRef.current) movePadTo(e.currentTarget);
                }}
                className="relative z-10 inline-flex h-9 items-center gap-1 rounded-xl px-3.5 text-sm font-medium"
                style={{ color: "var(--theme-text)" }}
              >
                <span>Resources</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    activeMenu === "resources" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <Link
                href="/#disciplines"
                onMouseEnter={(e) => {
                  cancelCloseTimer();
                  setActiveMenu(null);
                  movePadTo(e.currentTarget);
                }}
                onFocus={(e) => {
                  if (keyboardModeRef.current) movePadTo(e.currentTarget);
                }}
                className="relative z-10 inline-flex h-9 items-center rounded-xl px-3.5 text-sm font-medium"
                style={{ color: "var(--theme-text)" }}
              >
                Methodology
              </Link>
            </div>
          </nav>

          {/* Right Desktop Action Buttons */}
          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/resume"
              onMouseEnter={() => {
                movePadTo(null);
                setActiveMenu(null);
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-sm font-medium transition-transform duration-150 active:scale-[0.985]"
              style={{
                backgroundColor: "var(--theme-btn-sec-bg)",
                color: "var(--theme-btn-sec-text)",
              }}
            >
              <span>Résumé</span>
            </Link>
            <Link
              href="/contact"
              onMouseEnter={() => {
                movePadTo(null);
                setActiveMenu(null);
              }}
              className="group inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold transition-all duration-200 active:scale-[0.985]"
              style={{
                backgroundColor: "var(--theme-btn-bg)",
                color: "var(--theme-btn-text)",
              }}
            >
              <span>Contact</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>

          {/* Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/contact"
              className="inline-flex h-9 items-center rounded-xl px-3.5 text-sm font-semibold"
              style={{
                backgroundColor: "var(--theme-btn-bg)",
                color: "var(--theme-btn-text)",
              }}
            >
              Contact
            </Link>
            <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: "var(--theme-border)",
                    backgroundColor: "var(--theme-btn-sec-bg)",
                    color: "var(--theme-text)",
                  }}
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs" />
                <Dialog.Content className="fixed inset-x-3 top-3 z-50 max-h-[90svh] overflow-y-auto rounded-2xl border border-[#DFD9D7] bg-[#F5F3F2] p-5 text-[#09090B] shadow-2xl">
                  <div className="flex items-center justify-between border-b border-[#DFD9D7] pb-4">
                    <Dialog.Title className="font-sans text-base font-semibold text-[#09090B]">
                      Navigation
                    </Dialog.Title>
                    <Dialog.Description className="sr-only">
                      Navigate to portfolio sections, case studies, résumé, and contact page
                    </Dialog.Description>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close navigation menu"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DFD9D7] bg-white text-[#09090B]"
                      >
                        <X className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <nav aria-label="Mobile navigation" className="mt-4 grid gap-1.5">
                    <Link
                      href="/#pipeline"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-11 items-center rounded-xl px-3.5 text-base font-medium text-[#09090B] hover:bg-[#EAE6E4]"
                    >
                      Pipeline Graph
                    </Link>
                    <Link
                      href="/#capabilities"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-11 items-center rounded-xl px-3.5 text-base font-medium text-[#09090B] hover:bg-[#EAE6E4]"
                    >
                      Capabilities
                    </Link>
                    <Link
                      href="/work"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-11 items-center rounded-xl px-3.5 text-base font-medium text-[#09090B] hover:bg-[#EAE6E4]"
                    >
                      All 6 Case Studies
                    </Link>
                    <Link
                      href="/resume"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-11 items-center rounded-xl px-3.5 text-base font-medium text-[#09090B] hover:bg-[#EAE6E4]"
                    >
                      1-Page Résumé
                    </Link>
                    <a
                      href={RESUME_PDF_PATH}
                      download="Sachintha-Wijekoon-Resume.pdf"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-11 items-center justify-between rounded-xl px-3.5 text-base font-medium text-[#09090B] hover:bg-[#EAE6E4]"
                    >
                      <span>Download Résumé PDF</span>
                      <ArrowUpRight className="h-4 w-4 text-[#524B4B]" aria-hidden="true" />
                    </a>
                    <Link
                      href="/contact"
                      onClick={() => setMobileOpen(false)}
                      className="mt-2 flex min-h-11 items-center justify-center rounded-xl bg-[#09090B] px-4 text-base font-semibold text-white"
                    >
                      Contact Sachintha →
                    </Link>
                  </nav>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>

        {/* [SRC-VERIFIED] Invisible Geometric Hover Bridge + Smooth 3-Card Mega-Menu Dropdown */}
        <section
          id="nav-mega-dropdown"
          aria-label="Navigation submenu"
          ref={dropdownShellRef}
          style={{
            opacity: 0,
            visibility: "hidden",
            pointerEvents: "none",
          }}
          className="absolute inset-x-0 top-full hidden pt-2.5 lg:block"
        >
          {/* Geometric hover bridge preventing accidental gap close */}
          <div
            aria-hidden="true"
            className="nav_dropdown_bridge absolute inset-x-12 -top-2.5 h-3.5"
          />

          <div
            ref={dropdownPanelRef}
            className="mx-auto w-full max-w-[980px] rounded-[22px] border p-4 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.32)] backdrop-blur-2xl"
            style={{
              backgroundColor: "var(--theme-dropdown-bg)",
              borderColor: "var(--theme-border)",
              color: "var(--theme-text)",
            }}
          >
            <div className="mb-3 flex items-center justify-between px-2">
              <p
                className="font-mono text-xs font-medium tracking-[0.12em] uppercase"
                style={{ color: "var(--theme-muted)" }}
              >
                {currentPanel.heading}
              </p>
              <Link
                href={activeMenu === "resources" ? "/resume" : "/work"}
                onClick={() => setActiveMenu(null)}
                className="inline-flex items-center gap-1 font-mono text-xs font-medium tracking-wider uppercase transition-opacity hover:opacity-75"
                style={{ color: "var(--theme-text)" }}
              >
                <span>{activeMenu === "resources" ? "Open Résumé" : "View All 6"}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {currentPanel.cards.map((card) => {
                const isCardHovered = hoveredCardId === card.id;
                const inner = (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <MegaCardIcon kind={card.icon} hovered={isCardHovered} />
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 opacity-45 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      />
                    </div>
                    <p
                      className="mt-4 font-mono text-xs tracking-[0.08em] uppercase"
                      style={{ color: "var(--theme-muted)" }}
                    >
                      {card.eyebrow}
                    </p>
                    <p
                      className="mt-1 text-base font-semibold tracking-tight"
                      style={{ color: "var(--theme-text)" }}
                    >
                      {card.title}
                    </p>
                    <p
                      className="mt-1.5 text-sm leading-snug"
                      style={{ color: "var(--theme-muted)" }}
                    >
                      {card.description}
                    </p>
                  </>
                );

                const sharedProps = {
                  "data-mega-card": "",
                  onMouseEnter: () => setHoveredCardId(card.id),
                  onMouseLeave: () =>
                    setHoveredCardId((cur) => (cur === card.id ? null : cur)),
                  onFocus: () => setHoveredCardId(card.id),
                  onBlur: () =>
                    setHoveredCardId((cur) => (cur === card.id ? null : cur)),
                  onClick: () => setActiveMenu(null),
                  className:
                    "mega-menu-card group flex flex-col justify-between rounded-2xl border p-4 transition-colors duration-200",
                  style: {
                    backgroundColor: isCardHovered
                      ? "var(--theme-dropdown-card-hover)"
                      : "var(--theme-dropdown-card)",
                    borderColor: isCardHovered
                      ? "rgba(234, 88, 12, 0.35)"
                      : "var(--theme-border)",
                  },
                };

                if (card.external) {
                  return (
                    <a
                      key={card.id}
                      href={card.href}
                      target="_blank"
                      rel="noreferrer"
                      {...sharedProps}
                    >
                      {inner}
                    </a>
                  );
                }

                return (
                  <Link key={card.id} href={card.href} {...sharedProps}>
                    {inner}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </header>
  );
}
