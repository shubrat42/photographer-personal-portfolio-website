"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { works } from "@/content/work";

const categories = [
  "All",
  ...Array.from(new Set(works.map((work) => work.category))),
];

export function WorkIndex() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () =>
      active === "All"
        ? works
        : works.filter((work) => work.category === active),
    [active],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 md:gap-3">
        {categories.map((category) => {
          const isActive = category === active;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(category)}
              className={`rounded-full border px-4 py-2 text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                isActive
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/15 text-ink/65 hover:border-ink/40 hover:text-ink"
              }`}
            >
              {category}
            </button>
          );
        })}
        <span className="label-sm ml-auto text-mute">
          {String(filtered.length).padStart(2, "0")} projects
        </span>
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-16 md:grid-cols-2 md:gap-y-24">
        {filtered.map((work) => (
          <Link
            key={work.slug}
            href={`/work/${work.slug}`}
            className="group block"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
              <Image
                src={work.cover}
                alt={work.coverAlt}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
              <span className="label-sm absolute left-4 top-4 bg-cream/85 px-2.5 py-1.5 text-ink/75 backdrop-blur-sm">
                {work.category}
              </span>
            </div>

            <div className="mt-5 flex items-start justify-between gap-6 border-t border-ink/15 pt-4">
              <div>
                <h2 className="display text-2xl leading-tight md:text-3xl">
                  {work.title}
                </h2>
                <p className="display-italic mt-2 text-base text-ink/60">
                  {work.subtitle}
                </p>
              </div>
              <div className="label-sm shrink-0 text-right text-mute">
                <p>{work.index}</p>
                <p className="mt-1">{work.year}</p>
                <p className="mt-4 text-ink/70 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  ↗
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-sm text-ink/60">
          Nothing in this category yet.
        </p>
      ) : null}
    </div>
  );
}
