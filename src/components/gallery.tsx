"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryImage } from "@/content/work";
import { Lightbox } from "@/components/lightbox";

type GalleryProps = {
  images: GalleryImage[];
};

const spanClasses: Record<NonNullable<GalleryImage["span"]>, string> = {
  wide: "md:col-span-2 aspect-[16/10]",
  tall: "aspect-[3/4]",
  square: "aspect-square",
};

export function Gallery({ images }: GalleryProps) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid gap-3 md:grid-cols-2 md:gap-4">
        {images.map((image, imageIndex) => (
          <button
            key={`${image.src}-${imageIndex}`}
            type="button"
            onClick={() => setIndex(imageIndex)}
            aria-label={`Open photograph: ${image.caption}`}
            className={`group relative block w-full overflow-hidden bg-paper-2 ${
              spanClasses[image.span ?? "tall"]
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-paper/85 via-paper/20 to-transparent p-4 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="max-w-[80%] text-xs leading-relaxed text-ink/85">
                {image.caption}
              </span>
              <span className="label-sm shrink-0 text-ink/60">View ↗</span>
            </span>
          </button>
        ))}
      </div>

      <Lightbox
        images={images}
        index={index}
        onClose={() => setIndex(null)}
        onIndexChange={setIndex}
      />
    </>
  );
}
