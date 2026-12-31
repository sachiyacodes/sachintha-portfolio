"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const AREAS = [
  {
    title: "Machine learning",
    body: "Models that are tested on data they have never seen, and explained in plain words.",
    href: "/work/touchline",
    cta: "See Touchline",
    background: "#F2792B",
    dark: false,
    image: { src: "/images/touchline/dashboard.png", width: 1440, height: 1040 },
  },
  {
    title: "Data pipelines",
    body: "Messy files in, clean tables and dashboards out, with every number accounted for.",
    href: "/work/retailpulse",
    cta: "See RetailPulse",
    background: "#FBC98B",
    dark: false,
    image: { src: "/images/retailpulse/dashboard.png", width: 1440, height: 1050 },
  },
  {
    title: "Web and desktop apps",
    body: "Tools people use to run a business, from stock and billing to websites and enquiries.",
    href: "/work/ud-camera",
    cta: "See UD Camera",
    background: "#FFFFFF",
    dark: false,
    image: { src: "/images/ud-camera-dashboard-sanitized.png", width: 1818, height: 865 },
  },
];

/* Three panels. The one you point at opens up and slides its screenshot into view. */
export function WhatIDo() {
  const [active, setActive] = useState(0);

  return (
    <section id="capabilities" aria-labelledby="capabilities-heading" className="pt-4 pb-24 sm:pb-32">
      <div className="mx-auto w-full max-w-[1280px] px-3 sm:px-6">
        <div data-reveal-scope className="mb-8 px-1 md:mb-12">
          <h2
            id="capabilities-heading"
            data-reveal-lines
            className="max-w-3xl text-4xl leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-6xl"
            style={{ color: "var(--theme-text)" }}
          >
            Three things I build.
          </h2>
        </div>
        <div className="flex flex-col gap-4 lg:h-[540px] lg:flex-row">
          {AREAS.map((area, i) => (
            <Link
              key={area.title}
              href={area.href}
              data-open={active === i}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="area-panel group relative flex min-h-[430px] min-w-0 flex-col overflow-hidden rounded-[28px] text-[#09090B] lg:min-h-0"
              style={{ background: area.background }}
            >
              <span className="block p-6 sm:p-8 lg:w-[360px] lg:p-6 xl:w-[380px] xl:p-8">
                <span className="block max-w-[270px] text-[1.9rem] leading-[1.04] font-semibold tracking-[-0.035em] sm:text-4xl lg:max-w-[172px] lg:text-[1.75rem] xl:max-w-[222px] xl:text-4xl">
                  {area.title}
                </span>
                <span className="area-copy mt-4 block text-base leading-relaxed">
                  {area.body}
                  <span className="mt-3 block font-semibold underline underline-offset-4">{area.cta}</span>
                </span>
              </span>
              <span className="area-shot absolute top-[250px] left-6 block w-[620px] overflow-hidden rounded-tl-2xl shadow-[0_24px_60px_-20px_rgba(9,9,11,0.5)] sm:left-8 lg:top-[296px] lg:w-[720px]">
                <Image
                  src={area.image.src}
                  alt=""
                  width={area.image.width}
                  height={area.image.height}
                  sizes="720px"
                  className="h-auto w-full"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
