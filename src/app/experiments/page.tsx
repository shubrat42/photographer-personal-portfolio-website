import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { experiments, experimentsIntro } from "@/content/experiments";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "After hours",
  description:
    "Personal projects made outside commissioned work: a photobook, darkroom prints, a film archive and a small planning tool.",
};

export default function ExperimentsPage() {
  return (
    <>
      <section className="edge pb-14 pt-36 md:pb-20 md:pt-44">
        <div className="flex items-center justify-between gap-6">
          <p className="label text-mute">{experimentsIntro.kicker}</p>
          <p className="label text-mute">
            {String(experiments.length).padStart(2, "0")} projects
          </p>
        </div>

        <h1 className="display mt-10 text-[clamp(3.25rem,12vw,11rem)] leading-[0.84]">
          After
          <br />
          <span className="display-italic">hours.</span>
        </h1>

        <div className="mt-10 grid gap-8 border-t border-ink/15 pt-6 md:grid-cols-12">
          <p className="max-w-md text-sm leading-relaxed text-ink/60 md:col-span-6 md:text-base">
            {experimentsIntro.body}
          </p>
          <p className="max-w-xs text-sm leading-relaxed text-ink/60 md:col-span-4 md:col-start-9">
            None of these were commissioned. All of them are made with the same
            care as the work that pays for them.
          </p>
        </div>
      </section>

      <section className="edge pb-24 md:pb-36">
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {experiments.map((experiment, index) => (
            <Reveal key={experiment.slug} delay={(index % 2) * 90}>
              <Link
                href={`/experiments/${experiment.slug}`}
                className="group flex h-full flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
                  <Image
                    src={experiment.cover}
                    alt={experiment.coverAlt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-paper/60 to-transparent opacity-70" />
                  <span className="label-sm absolute left-4 top-4 bg-cream/85 px-2.5 py-1.5 text-ink/75 backdrop-blur-sm">
                    {experiment.category}
                  </span>
                </div>

                <div className="mt-5 flex flex-1 flex-col border-t border-ink/15 pt-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="display text-2xl md:text-3xl">
                      {experiment.title}
                    </h2>
                    <span className="label-sm text-mute">
                      {experiment.index} / {experiment.year}
                    </span>
                  </div>
                  <p className="display-italic mt-2 text-base text-ink/60">
                    {experiment.subtitle}
                  </p>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/60">
                    {experiment.summary}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-6 text-xs text-mute">
                    <span>{experiment.status}</span>
                    <span className="flex items-center gap-2 text-ink/70 transition-transform duration-500 group-hover:translate-x-1">
                      Open project ↗
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
