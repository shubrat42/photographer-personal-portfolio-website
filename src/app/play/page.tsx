import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { playChapters, playIntro } from "@/content/play";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Play",
  description:
    "Five curiosities outside the brief: photography, music, film, training and cars.",
};

export default function PlayPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44">
        <Image
          src="/images/hero-portrait.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/80 via-paper/75 to-paper" />

        <div className="edge relative">
          <div className="flex items-center justify-between gap-6">
            <p className="label text-mute">{playIntro.kicker}</p>
            <p className="label text-mute">Section 03</p>
          </div>

          <h1 className="display mt-10 text-[clamp(3.25rem,12vw,11rem)] leading-[0.84]">
            Serious
            <br />
            <span className="display-italic">about play.</span>
          </h1>

          <div className="mt-10 grid gap-8 border-t border-ink/15 pt-6 md:grid-cols-12">
            <p className="max-w-md text-sm leading-relaxed text-ink/65 md:col-span-6 md:text-base">
              {playIntro.body}
            </p>
            <div className="md:col-span-4 md:col-start-9">
              <p className="label-sm text-mute">Contents</p>
              <ul className="mt-4 space-y-2">
                {playChapters.map((chapter) => (
                  <li key={chapter.slug}>
                    <a
                      href={`#${chapter.slug}`}
                      className="group flex items-baseline gap-3 text-sm text-ink/60 transition-colors hover:text-ink"
                    >
                      <span className="label-sm text-mute">
                        {chapter.number}
                      </span>
                      <span>
                        {chapter.title}{" "}
                        <span className="display-italic">{chapter.accent}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="edge pb-20">
        {playChapters.map((chapter) => (
          <article
            key={chapter.slug}
            id={chapter.slug}
            className="scroll-mt-24 border-t border-ink/10 py-14 md:py-24"
          >
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-6 md:sticky md:top-24 md:self-start">
                <Reveal>
                  <div className="img-zoom relative aspect-[4/5] overflow-hidden bg-paper-2">
                    <Image
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="label-sm mt-3 flex items-center justify-between gap-4 text-mute">
                    <span>{chapter.caption}</span>
                    <span>{chapter.meta}</span>
                  </div>
                </Reveal>
              </div>

              <div className="md:col-span-5 md:col-start-8 md:pt-8">
                <Reveal delay={80}>
                  <div className="flex items-center justify-between">
                    <p className="label text-mute">
                      {chapter.number} / {String(playChapters.length).padStart(2, "0")}
                    </p>
                    <span className="display-italic text-xl text-ink/25">
                      {chapter.number}
                    </span>
                  </div>

                  <h2 className="display mt-6 text-[clamp(2.25rem,4.8vw,4.5rem)] leading-[1.02]">
                    {chapter.title}
                    <br />
                    <span className="display-italic">{chapter.accent}</span>
                  </h2>

                  <p className="display-italic mt-5 text-xl text-ink/60">
                    {chapter.subtitle}
                  </p>

                  <p className="mt-8 text-sm leading-[1.85] text-ink/60 md:text-base">
                    {chapter.body}
                  </p>
                </Reveal>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="relative overflow-hidden border-y border-ink/10">
        <Image
          src="/images/still-02.jpg"
          alt="A glass and folded linen in low light"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/70 to-paper/20" />
        <div className="edge relative flex flex-col items-start justify-between gap-8 py-20 md:flex-row md:items-end">
          <div>
            <p className="label text-ink/60">A small keepsake</p>
            <h2 className="display mt-4 text-[clamp(2.25rem,5vw,4.5rem)]">
              Worth another{" "}
              <span className="display-italic">look.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/60">
              The photographs in this room come from the same archive as the
              commissions — just made without a brief.
            </p>
          </div>
          <Link href="/contact" className="label link-line text-ink">
            Ask about a print ↗
          </Link>
        </div>
      </section>
    </>
  );
}
