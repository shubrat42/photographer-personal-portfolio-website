"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FilmChapter } from "@/content/film";

export function FilmExperience({ chapters }: { chapters: FilmChapter[] }) {
  const [active, setActive] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { threshold: 0.5 },
    );

    for (const element of sectionRefs.current) {
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const progress = ((active + 1) / chapters.length) * 100;

  return (
    <div className="relative border-t border-ink/10">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-paper">
        {chapters.map((chapter, index) => (
          <div
            key={chapter.id}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              index === active ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={index !== active}
          >
            <Image
              src={chapter.image}
              alt={chapter.imageAlt}
              fill
              sizes="100vw"
              priority={index === 0}
              className="object-cover"
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/35 to-paper/45" />

        <div className="edge absolute inset-x-0 top-0 flex items-center justify-between pt-24 md:pt-28">
          <p className="label-sm bg-cream/80 px-2.5 py-1.5 text-ink/70 backdrop-blur-sm">
            The Salt Road
          </p>
          <p className="label-sm bg-cream/80 px-2.5 py-1.5 text-ink/70 backdrop-blur-sm">
            {chapters[active].number} /{" "}
            {String(chapters.length).padStart(2, "0")}
          </p>
        </div>

        <div className="edge absolute inset-x-0 bottom-0 pb-7">
          <div className="flex items-center gap-2">
            {chapters.map((chapter, index) => (
              <span
                key={chapter.id}
                className={`h-px flex-1 transition-colors duration-700 ${
                  index <= active ? "bg-ink/80" : "bg-ink/20"
                }`}
              />
            ))}
            <span className="label-sm w-10 text-right text-ink/60">
              {Math.round(progress)}%
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-[100svh]">
        {chapters.map((chapter, index) => {
          const isActive = index === active;
          return (
            <section
              key={chapter.id}
              id={chapter.id}
              ref={(element) => {
                sectionRefs.current[index] = element;
              }}
              data-index={index}
              aria-labelledby={`${chapter.id}-title`}
              className="flex min-h-[100svh] scroll-mt-0 items-end pb-28 pt-40"
            >
              <div className="edge w-full">
                <div
                  className={`grid gap-8 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] md:grid-cols-12 ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0 md:opacity-35"
                  }`}
                >
                  <div className="md:col-span-7">
                    <p className="label text-ink/65">{chapter.kicker}</p>
                    <h2
                      id={`${chapter.id}-title`}
                      className="display mt-4 text-[clamp(2.6rem,7.5vw,6.5rem)] leading-[0.9]"
                    >
                      {chapter.title}
                      <br />
                      <span className="display-italic">{chapter.accent}</span>
                    </h2>
                  </div>

                  <div className="self-end md:col-span-4 md:col-start-9">
                    <p className="text-sm leading-relaxed text-ink/75 md:text-base">
                      {chapter.body}
                    </p>
                    <p className="label-sm mt-6 text-ink/60">{chapter.note}</p>
                  </div>
                </div>
              </div>
            </section>
          );
        })}

        <section className="flex min-h-[46svh] items-center bg-paper">
          <div className="edge flex w-full flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center">
            <p className="label text-mute">End of film</p>
            <p className="display text-3xl md:text-5xl">
              Thank you for{" "}
              <span className="display-italic">looking.</span>
            </p>
            <a href="#top" className="label link-line text-ink/70">
              Back to top ↑
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
