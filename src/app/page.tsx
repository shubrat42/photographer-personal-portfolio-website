import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { works } from "@/content/work";
import { Reveal } from "@/components/reveal";
import { Marquee } from "@/components/marquee";
import { HeroSlideshow } from "@/components/hero-slideshow";

const heroSlides = [
  {
    src: "/images/gallery/photos/01.jpg",
    alt: "Long covered terrace with tables set between planting and a green-lit stone floor",
  },
  {
    src: "/images/gallery/photos/23.jpg",
    alt: "Long dining table with blue chairs, shot vertically into the room",
    position: "50% 40%",
  },
  {
    src: "/images/gallery/photos/28.jpg",
    alt: "Dining hall framed by arched windows and hanging lamps",
    position: "50% 50%",
  },
  {
    src: "/images/gallery/photos/46.jpg",
    alt: "Bartender in a yellow shirt pouring a drink at a lit back bar",
    position: "50% 35%",
  },
  {
    src: "/images/gallery/photos/14.jpg",
    alt: "Restaurant frontage with two white cars parked below the sign",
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
          { src: "/images/gallery/photos/09.jpg", alt: "", caption: "The terrace · 2024" },
          { src: "/images/gallery/photos/24.jpg", alt: "", caption: "Dining room · 2024" },
          { src: "/images/gallery/photos/36.jpg", alt: "", caption: "Upstairs · 2024" },
          { src: "/images/gallery/photos/44.jpg", alt: "", caption: "The tank · 2024" },
          { src: "/images/gallery/photos/05.jpg", alt: "", caption: "The bar · 2024" },
          { src: "/images/gallery/photos/39.jpg", alt: "", caption: "A room · 2024" },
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
