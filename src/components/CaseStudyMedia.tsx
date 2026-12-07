"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { CaseMedia } from "@/data/caseStudies";

export function CaseStudyMedia({
  media,
  projectTitle,
}: {
  media: CaseMedia[];
  projectTitle: string;
}) {
  const [activeImage, setActiveImage] = useState<CaseMedia | null>(null);

  if (media.length === 0) {
    return (
      <section
        aria-label={`${projectTitle} visual status`}
        className="rounded-[22px] border border-black/[0.09] bg-white p-6 sm:p-8"
      >
        <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#C2410C] uppercase">
          PROTOCOL &amp; CODE EVIDENCE ONLY
        </p>
        <h2 className="mt-2 text-xl font-semibold text-[#09090B]">
          No application screenshot committed in source
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#524B4B]">
          No live Windows GUI capture is stored in the reviewed repository checkout. Per portfolio evidence rules, no decorative or fabricated interface mockup is substituted here.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-label={`${projectTitle} screenshot gallery`}
      className={`grid grid-cols-1 gap-5 ${media.length > 1 ? "md:grid-cols-2" : ""}`}
    >
      {media.map((item, index) => {
        const spanFull = media.length === 1 || (media.length === 3 && index === 0);
        return (
          <figure
            key={item.src}
            className={`m-0 flex flex-col justify-between overflow-hidden rounded-[22px] border border-black/[0.09] bg-white shadow-[0_12px_32px_-20px_rgba(9,9,11,0.08)] ${
              spanFull ? "md:col-span-2" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveImage(item)}
              aria-label={`Zoom ${projectTitle} screenshot ${index + 1}: ${item.caption}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden bg-[#101014] text-left"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                priority={index === 0}
                loading={index === 0 ? undefined : "eager"}
                sizes={
                  spanFull
                    ? "(max-width: 900px) 94vw, 1140px"
                    : "(max-width: 768px) 94vw, 560px"
                }
                className="mx-auto block max-h-[560px] w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              />
              <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-xl border border-black/15 bg-white/90 px-3 py-1 font-mono text-xs font-semibold text-[#09090B] opacity-0 shadow-sm transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Zoom
              </span>
            </button>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.08] px-4 py-3 font-mono text-xs text-[#524B4B]">
              <span>
                {String(index + 1).padStart(2, "0")} · {item.caption}
              </span>
              <span className="font-semibold text-[#09090B]">{projectTitle}</span>
            </figcaption>
          </figure>
        );
      })}

      <Dialog.Root
        open={Boolean(activeImage)}
        onOpenChange={(open) => !open && setActiveImage(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
          {activeImage && (
            <Dialog.Content className="fixed inset-4 z-50 m-auto flex max-h-[92vh] max-w-6xl flex-col overflow-hidden rounded-2xl border border-black/15 bg-white shadow-2xl">
              <div className="flex items-center justify-between gap-4 border-b border-black/10 px-4 py-3">
                <div>
                  <Dialog.Title className="text-sm font-semibold text-[#09090B]">
                    {projectTitle}
                  </Dialog.Title>
                  <Dialog.Description className="font-mono text-xs text-[#524B4B]">
                    {activeImage.caption}
                  </Dialog.Description>
                </div>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close image preview"
                    className="ed-btn-secondary !h-10 !w-10 !min-h-10 !p-0"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </Dialog.Close>
              </div>
              <div className="flex-1 overflow-auto bg-[#0D0D11] p-4">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  width={activeImage.width}
                  height={activeImage.height}
                  sizes="95vw"
                  className="mx-auto block h-auto max-w-full"
                />
              </div>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
