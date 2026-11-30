import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { film } from "@/content/film";
import { FilmExperience } from "@/components/film-experience";

export const metadata: Metadata = {
  title: "The Salt Road",
  description:
    "A short film in five passages, photographed on the salt flats of Kutch. Scroll to move through it.",
  openGraph: {
    title: "The Salt Road — a short film",
    description:
      "A short film in five passages, photographed on the salt flats of Kutch.",
    images: ["/images/film-dunes.jpg"],
  },
};

export default function FilmPage() {
  return (
    <>
      <section className="relative flex min-h-[92svh] flex-col justify-end overflow-hidden pb-12 pt-36">
        <Image
          src={film.chapters[0].image}
          alt={film.chapters[0].imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/55 via-paper/15 to-paper" />

        <div className="edge relative">
          <div className="flex items-center justify-between gap-6 border-b border-ink/20 pb-5">
            <Link href="/" className="label text-ink/60 hover:text-ink">
              ← Back to portfolio
            </Link>
            <p className="label text-ink/60">
              {film.year} · {film.runtime}
            </p>
          </div>

          <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label text-ink/65">{film.kicker}</p>
              <h1 className="display mt-4 text-[clamp(3.25rem,13vw,13rem)] leading-[0.82]">
                The Salt
                <br />
                <span className="display-italic">Road.</span>
              </h1>
            </div>
            <div className="max-w-sm md:pb-4">
              <p className="display-italic text-xl text-ink/80 md:text-2xl">
                {film.logline}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/60">
                {film.intro}
              </p>
              <p className="label-sm mt-8 text-ink/60">
                Scroll to enter ↓
              </p>
            </div>
          </div>
        </div>
      </section>

      <FilmExperience chapters={film.chapters} />

      <section className="border-t border-ink/10 bg-paper-2">
        <div className="edge py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="label text-mute">Credits</p>
              <h2 className="display mt-4 text-3xl md:text-4xl">
                A film made{" "}
                <span className="display-italic">slowly.</span>
              </h2>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink/60">
                Photographed over three mornings in the Little Rann of Kutch.
                Cut, graded and scored in the studio in Jaipur.
              </p>
            </div>

            <div className="md:col-span-7 md:col-start-6">
              <dl className="divide-y divide-ink/10 border-y border-ink/10">
                {film.credits.map((credit) => (
                  <div
                    key={credit.label}
                    className="grid grid-cols-2 gap-4 py-4"
                  >
                    <dt className="label-sm text-mute">{credit.label}</dt>
                    <dd className="text-sm text-ink/75">{credit.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                <Link href="/work/salt-and-distance" className="label link-line text-ink/70">
                  Read the still series ↗
                </Link>
                <Link href="/contact" className="label link-line text-ink/70">
                  Commission a film
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
