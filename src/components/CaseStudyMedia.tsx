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

  if (media.length === 0) return null;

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
            className={`m-0 flex flex-col self-start overflow-hidden rounded-[28px] bg-white ${
              spanFull ? "md:col-span-2" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveImage(item)}
              aria-label={`Zoom ${projectTitle} screenshot ${index + 1}: ${item.caption}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden bg-[#FCE1C4] p-4 text-left sm:p-8"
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
                className="mx-auto block max-h-[560px] w-auto max-w-full rounded-xl object-contain shadow-[0_20px_50px_-24px_rgba(90,32,10,0.5)] transition-transform duration-300 group-hover:scale-[1.01]"
              />
              <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#09090B] opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Zoom
              </span>
            </button>
            <figcaption className="px-6 py-4 text-sm text-[#524B4B]">
              {item.caption}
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
            <Dialog.Content className="fixed inset-4 z-50 m-auto flex max-h-[92vh] max-w-6xl flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl">
              <div className="flex items-center justify-between gap-4 border-b border-black/10 px-4 py-3">
                <div>
                  <Dialog.Title className="text-sm font-semibold text-[#09090B]">
                    {projectTitle}
                  </Dialog.Title>
                  <Dialog.Description className="text-sm text-[#524B4B]">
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
              <div className="flex-1 overflow-auto bg-[#FCE1C4] p-4 sm:p-8">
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
