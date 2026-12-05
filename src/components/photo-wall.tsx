"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Lightbox } from "@/components/lightbox";
import type { Photo } from "@/content/gallery";
import type { GalleryImage } from "@/content/work";

/**
 * Columns finish their own travel at slightly different points, so each one
 * moves and settles on its own instead of gliding as a single sheet. Motion is
 * scroll-bound: once the section is spent, everything stops.
 */
const COLUMN_FINISH = [0.74, 0.84, 0.9, 0.98];

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function splitColumns(photos: Photo[], count: number) {
  const columns = Array.from({ length: count }, () => ({
    items: [] as Photo[],
    weight: 0,
  }));

  for (const photo of photos) {
    let target = columns[0];
    for (const column of columns) {
      if (column.weight < target.weight) target = column;
    }
    target.items.push(photo);
    target.weight += photo.height / photo.width;
  }

  return columns.map((column) => column.items);
}

export function PhotoWall({ photos }: { photos: Photo[] }) {
  const [columnCount, setColumnCount] = useState(2);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const columnRefs = useRef<Array<HTMLDivElement | null>>([]);

  const grouped = useMemo(
    () => splitColumns(photos, columnCount),
    [photos, columnCount],
  );

  const lightboxImages: GalleryImage[] = useMemo(
    () =>
      photos.map((photo) => ({
        src: photo.src,
        alt: photo.alt,
        caption: `${photo.title}, ${photo.year}`,
      })),
    [photos],
  );

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const sync = () => setColumnCount(query.matches ? 4 : 2);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const grid = gridRef.current;
    if (!section || !stage || !grid) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 768px)");
    let frame = 0;
    let limits: number[] = [];
    let enabled = false;

    const reset = () => {
      enabled = false;
      limits = [];
      stage.style.height = "";
      stage.style.position = "";
      stage.style.top = "";
      section.style.height = "";
      for (const column of columnRefs.current) {
        if (column) column.style.transform = "";
      }
    };

    const update = () => {
      frame = 0;
      if (!enabled) return;

      const viewport = document.documentElement.clientHeight;
      const pinned = Math.max(1, section.offsetHeight - viewport);
      const raw = Math.min(
        1,
        Math.max(0, -section.getBoundingClientRect().top / pinned),
      );

      columnRefs.current.forEach((column, index) => {
        if (!column) return;
        const finish = COLUMN_FINISH[index % COLUMN_FINISH.length] ?? 1;
        const progress = Math.min(1, raw / finish);
        const eased = progress * progress * (3 - 2 * progress);
        column.style.transform = `translate3d(0, ${(-eased * limits[index]).toFixed(2)}px, 0)`;
      });
    };

    const measure = () => {
      if (window.innerWidth < 768 || motion.matches) {
        reset();
        return;
      }

      enabled = true;
      const viewport = document.documentElement.clientHeight;
      stage.style.height = `${viewport}px`;
      stage.style.position = "sticky";
      stage.style.top = "0px";

      const visible = grid.clientHeight;
      limits = columnRefs.current.map((column) =>
        column ? Math.max(0, column.scrollHeight - visible) : 0,
      );
      const travel = Math.max(0, ...limits);
      section.style.height = `${viewport + travel}px`;
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    motion.addEventListener("change", measure);
    desktop.addEventListener("change", measure);
    document.fonts?.ready.then(measure).catch(() => {});

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      motion.removeEventListener("change", measure);
      desktop.removeEventListener("change", measure);
      if (frame) cancelAnimationFrame(frame);
      reset();
    };
  }, [grouped]);

  return (
    <>
      <section ref={sectionRef} className="relative border-t border-ink/10">
        <div ref={stageRef} className="overflow-hidden">
          <div className="edge flex h-full flex-col pb-4 pt-24 md:pt-28">
            <div className="flex items-end justify-between gap-6 pb-5">
              <p className="label text-mute">
                Frames 01 — {String(photos.length).padStart(2, "0")}
              </p>
              <p className="label-sm hidden text-mute sm:block">Scroll ↓</p>
            </div>

            <div
              ref={gridRef}
              className="grid min-h-0 flex-1 grid-cols-2 items-start gap-x-3 overflow-hidden md:grid-cols-4 md:gap-x-4"
            >
              {grouped.map((items, columnIndex) => (
                <div
                  key={columnIndex}
                  ref={(element) => {
                    columnRefs.current[columnIndex] = element;
                  }}
                  className="flex flex-col will-change-transform"
                >
                  {items.map((photo) => {
                    const photoIndex = photos.indexOf(photo);

                    return (
                      <figure key={photo.src} className="group mb-3 md:mb-4">
                        <button
                          type="button"
                          onClick={() => setOpenIndex(photoIndex)}
                          aria-label={`Open photograph: ${photo.title}`}
                          className="relative block w-full overflow-hidden bg-paper-2"
                          style={{
                            aspectRatio: `${photo.width} / ${photo.height}`,
                          }}
                        >
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            unoptimized
                            sizes="(min-width: 768px) 24vw, 48vw"
                            loading={photoIndex < 12 ? "eager" : "lazy"}
                            className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                          />
                          <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-paper/85 via-paper/20 to-transparent p-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                            <span className="label-sm text-ink/70">
                              {String(photoIndex + 1).padStart(2, "0")}
                            </span>
                            <span className="label-sm text-ink/60">View ↗</span>
                          </span>
                        </button>

                        <figcaption className="mt-2 flex items-baseline justify-between gap-3 border-t border-ink/10 pt-1.5">
                          <span className="text-[11px] leading-tight text-ink/75">
                            {photo.title}
                          </span>
                          <span className="label-sm shrink-0 text-mute">
                            {photo.year}
                          </span>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        images={lightboxImages}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </>
  );
}
