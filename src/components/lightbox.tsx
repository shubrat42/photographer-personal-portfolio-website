"use client";

import Image from "next/image";
import { useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import type { GalleryImage } from "@/content/work";

type LightboxProps = {
  images: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
};

export function Lightbox({
  images,
  index,
  onClose,
  onIndexChange,
}: LightboxProps) {
  const open = index !== null;

  const next = useCallback(() => {
    if (index === null) return;
    onIndexChange((index + 1) % images.length);
  }, [index, images.length, onIndexChange]);

  const previous = useCallback(() => {
    if (index === null) return;
    onIndexChange((index - 1 + images.length) % images.length);
  }, [index, images.length, onIndexChange]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, next, previous, onClose]);

  if (index === null) return null;
  const image = images[index];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photograph viewer"
      className="fixed inset-0 z-[100] flex flex-col bg-paper/95 backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-4 border-b border-ink/10 px-5 py-4 md:px-8">
        <p className="label-sm text-ink/60">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(images.length).padStart(2, "0")}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="label-sm flex items-center gap-3 text-ink/70 transition-colors hover:text-ink"
          aria-label="Close viewer"
        >
          Close <span aria-hidden>✕</span>
        </button>
      </div>

      <div className="relative flex-1">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          className="object-contain p-3 md:p-10"
          priority
        />

        <button
          type="button"
          onClick={previous}
          aria-label="Previous photograph"
          className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ink/15 bg-cream/80 text-ink/80 backdrop-blur transition-colors hover:border-ink/40 hover:text-ink md:left-6"
        >
          ←
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next photograph"
          className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ink/15 bg-cream/80 text-ink/80 backdrop-blur transition-colors hover:border-ink/40 hover:text-ink md:right-6"
        >
          →
        </button>
      </div>

      <div className="flex items-center justify-between gap-6 border-t border-ink/10 px-5 py-4 md:px-8">
        <p className="text-xs text-ink/60 md:text-sm">{image.caption}</p>
        <p className="label-sm hidden text-mute sm:block">
          Use ← → to browse
        </p>
      </div>
    </div>,
    document.body,
  );
}
