import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { works } from "@/content/work";
import { playChapters } from "@/content/play";
import { experiments } from "@/content/experiments";
import { film } from "@/content/film";
import { Reveal } from "@/components/reveal";
import { Marquee } from "@/components/marquee";
import { HeroSlideshow } from "@/components/hero-slideshow";

const heroSlides = [
  {
    src: "/images/monsoon-01.jpg",
    alt: "A rain-soaked stone courtyard in Jaipur with a lone figure walking under an umbrella",
  },
  {
    src: "/images/hero-portrait.jpg",
    alt: "Portrait of a woman beside a tall window in warm light",
    position: "50% 30%",
  },
  {
    src: "/images/concrete-01.jpg",
    alt: "A brutalist concrete staircase and curved wall in hard midday sunlight",
    position: "40% 50%",
  },
  {
    src: "/images/night-01.jpg",
    alt: "A vintage silver sports car on wet asphalt at night under a sodium streetlamp",
  },
  {
    src: "/images/salt-01.jpg",
    alt: "A lone figure in a red shawl crossing the white salt desert at dawn",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pb-8">
        <div className="relative h-[62svh] min-h-[420px] w-full overflow-hidden bg-paper-2 md:h-[78svh]">
          <HeroSlideshow slides={heroSlides} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper via-paper/30 to-transparent" />
          <div className="edge absolute inset-x-0 bottom-4 flex items-center justify-between gap-4 md:bottom-6">
            <span className="label-sm inline-block bg-cream/80 px-2.5 py-1.5 text-ink/70 backdrop-blur-sm">
              In rotation — five frames
            </span>
            <span className="label-sm hidden bg-cream/80 px-2.5 py-1.5 text-ink/70 backdrop-blur-sm sm:inline-block">
              Scroll to look ↓
            </span>
          </div>
        </div>

        <div className="edge relative pt-8 md:pt-10">
          <div className="flex items-start justify-between gap-6 border-b border-ink/10 pb-5">
            <p className="label text-ink/60">
              Independent photographer
              <br />
              Est. 2014
            </p>
            <p className="label text-right text-ink/60">
              {site.based}
              <br />
              {site.scope}
            </p>
          </div>

          <div className="mt-8 md:mt-10">
            <p className="label mb-5 text-ink/60">Portfolio 2019 — 2026</p>
            <h1 className="display text-[clamp(4.5rem,15vw,11rem)] leading-[0.8]">
              Light,
              <br />
              <span className="display-italic pl-[10vw] text-ink/90">
                held.
              </span>
            </h1>

            <div className="mt-8 grid gap-8 border-t border-ink/20 pt-6 md:mt-10 md:grid-cols-12">
              <p className="max-w-md text-sm leading-relaxed text-ink/70 md:col-span-6 md:text-base">
                {site.description}
              </p>
              <div className="flex flex-col gap-2 md:col-span-3 md:col-start-10">
                <span className="label text-ink/60">Now</span>
                <p className="text-sm text-ink/80">{site.availability}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="edge relative mt-10 flex items-center justify-between md:mt-12">
          <span className="label-sm text-ink/60">Scroll to look</span>
          <span className="label-sm text-ink/60">
            Portraits · Places · Machines
          </span>
        </div>
      </section>

      <Marquee
        items={[
          { src: "/images/monsoon-02.jpg", alt: "", caption: "Bundi · 2025" },
          { src: "/images/concrete-01.jpg", alt: "", caption: "Chandigarh · 2024" },
          { src: "/images/salt-01.jpg", alt: "", caption: "Kutch · 2023" },
          { src: "/images/night-02.jpg", alt: "", caption: "Mumbai · 2026" },
          { src: "/images/still-01.jpg", alt: "", caption: "Studio · 2025" },
          { src: "/images/hero-portrait.jpg", alt: "", caption: "Portrait · 2025" },
        ]}
      />

      {/* Approach */}
      <section className="edge py-24 md:py-36">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="label text-mute">01 — Approach</p>
          </div>
          <div className="md:col-span-9">
            <Reveal>
              <p className="display max-w-[24ch] text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.03]">
                A photograph should feel like a room you can{" "}
                <span className="display-italic">walk into.</span>
              </p>
            </Reveal>

            <div className="mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
              <Reveal delay={80}>
                <p className="text-sm leading-[1.85] text-ink/60 md:text-base">
                  I photograph people, buildings and the weather between them.
                  Most of it is made slowly, on film, with one lens and a
                  willingness to wait. The commission is the excuse; the looking
                  is the work.
                </p>
              </Reveal>
              <Reveal delay={160}>
                <p className="text-sm leading-[1.85] text-ink/60 md:text-base">
                  Twelve years in, I still prefer available light, a subject
                  that has not been styled into silence, and the frame that
                  happens thirty seconds after everyone thinks we are finished.
                </p>
              </Reveal>
            </div>

            <Reveal delay={220}>
              <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-ink/10 pt-6">
                <span className="display-italic text-lg text-ink/70">
                  Harsh Singh
                </span>
                <span className="label-sm text-mute">
                  Jaipur · Working worldwide
                </span>
                <span className="label-sm text-mute">
                  Film · Digital · Darkroom
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section className="edge pb-24 md:pb-36">
        <div className="flex items-end justify-between gap-6 border-t border-ink/15 pt-6">
          <p className="label text-mute">02 — Selected work</p>
          <Link href="/work" className="label link-line text-ink/70">
            All work ({String(works.length).padStart(2, "0")})
          </Link>
        </div>

        <div className="mt-14 flex flex-col gap-20 md:gap-32">
          {works.slice(0, 4).map((work, index) => (
            <Reveal key={work.slug}>
              <Link
                href={`/work/${work.slug}`}
                className="group grid gap-6 md:grid-cols-12 md:items-end"
              >
                <div
                  className={`${
                    index % 2 === 0
                      ? "md:col-span-7"
                      : "md:col-span-7 md:order-2"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
                    <Image
                      src={work.cover}
                      alt={work.coverAlt}
                      fill
                      sizes="(min-width: 768px) 55vw, 100vw"
                      className="object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <div
                  className={`${
                    index % 2 === 0
                      ? "md:col-span-5 md:pl-4"
                      : "md:col-span-5 md:order-1 md:text-right"
                  }`}
                >
                  <p className="label-sm text-mute">
                    {work.index} / {work.category}
                  </p>
                  <h2 className="display mt-4 text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[0.95]">
                    {work.title}
                  </h2>
                  <p className="display-italic mt-3 text-xl text-ink/60">
                    {work.subtitle}
                  </p>
                  <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/65 md:inline-block">
                    {work.summary}
                  </p>
                  <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-4 text-xs text-mute">
                    <span>{work.year}</span>
                    <span className="flex items-center gap-2 text-ink/80 transition-transform duration-500 group-hover:translate-x-1">
                      View project <span aria-hidden>↗</span>
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Play */}
      <section className="border-y border-ink/10 bg-paper-2">
        <div className="edge py-24 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="label text-mute">03 — Outside the brief</p>
              <h2 className="display mt-6 text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.9]">
                Serious
                <br />
                <span className="display-italic">about play.</span>
              </h2>
            </div>
            <Link href="/play" className="label link-line text-ink/70">
              Enter the room ↗
            </Link>
          </div>

          <div className="mt-14 grid gap-3 sm:grid-cols-3">
            {playChapters.slice(0, 3).map((chapter, index) => (
              <Reveal key={chapter.slug} delay={index * 90}>
                <Link
                  href={`/play#${chapter.slug}`}
                  className="group relative block aspect-[3/4] overflow-hidden bg-paper-3"
                >
                  <Image
                    src={chapter.image}
                    alt={chapter.imageAlt}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover opacity-85 transition-all duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-paper/90 via-paper/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                    <div>
                      <p className="label-sm text-ink/60">
                        {chapter.number}
                      </p>
                      <p className="display mt-2 text-2xl">
                        {chapter.title}{" "}
                        <span className="display-italic">{chapter.accent}</span>
                      </p>
                    </div>
                    <span className="text-ink/60 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Film */}
      <section className="relative h-[85svh] min-h-[540px] overflow-hidden">
        <Image
          src={film.chapters[0].image}
          alt={film.chapters[0].imageAlt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/35 to-paper/20" />

        <div className="edge relative flex h-full flex-col justify-between py-16">
          <div className="flex items-start justify-between gap-6">
            <p className="label inline-block bg-cream/80 px-3 py-2 text-ink/70 backdrop-blur-sm">
              04 — A short film
            </p>
            <p className="label inline-block bg-cream/80 px-3 py-2 text-ink/70 backdrop-blur-sm">
              {film.year}
            </p>
          </div>

          <div>
            <p className="label text-ink/65">{film.kicker}</p>
            <h2 className="display mt-4 text-[clamp(3rem,11vw,10rem)] leading-[0.85]">
              The Salt{" "}
              <span className="display-italic text-ink/90">Road.</span>
            </h2>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-ink/20 pt-5">
              <p className="max-w-md text-sm leading-relaxed text-ink/70">
                {film.intro}
              </p>
              <Link href="/film" className="label link-line text-ink">
                Enter the film ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* After hours */}
      <section className="edge py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label text-mute">05 — After hours</p>
            <h2 className="display mt-6 text-[clamp(2.5rem,6vw,5.5rem)]">
              On the{" "}
              <span className="display-italic">clock.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ink/60">
            Personal projects, printed matter and one small tool. Made after
            the commissions are delivered.
          </p>
        </div>

        <div className="mt-12">
          {experiments.map((experiment, index) => (
            <Reveal key={experiment.slug} delay={index * 60}>
              <Link
                href={`/experiments/${experiment.slug}`}
                className="group grid grid-cols-[2rem_1fr_auto] items-center gap-4 border-t border-ink/10 py-6 md:gap-8 md:py-8"
              >
                <span className="label-sm text-mute">{experiment.index}</span>
                <div>
                  <h3 className="display text-2xl transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">
                    {experiment.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink/60">
                    {experiment.category} · {experiment.year}
                  </p>
                </div>
                <span className="text-ink/55 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink">
                  ↗
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-6">
          <Link href="/experiments" className="label link-line text-ink/70">
            Explore all projects
          </Link>
          <Link href="/contact" className="label link-line text-ink/70">
            Start a project
          </Link>
        </div>
      </section>

      {/* Closing band */}
      <section className="border-t border-ink/10 bg-paper-2">
        <div className="edge flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <p className="display text-2xl md:text-4xl">
            Currently booking{" "}
            <span className="display-italic text-ember">2027.</span>
          </p>
          <a
            href={`mailto:${site.email}`}
            className="label link-line text-ink/75"
          >
            {site.email}
          </a>
        </div>
      </section>
    </>
  );
}
