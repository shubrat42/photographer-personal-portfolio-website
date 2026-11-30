import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNextWork, getWork, works } from "@/content/work";
import { Gallery } from "@/components/gallery";
import { Reveal } from "@/components/reveal";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return { title: "Project not found" };

  return {
    title: work.title,
    description: work.summary,
    openGraph: {
      title: work.title,
      description: work.summary,
      images: [work.cover],
    },
  };
}

export default async function WorkDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const next = getNextWork(slug);
  const meta = [
    { label: "Year", value: work.year },
    { label: "Client", value: work.client },
    { label: "Role", value: work.role },
    { label: "Location", value: work.location },
  ];

  return (
    <>
      {/* Cover */}
      <section className="relative flex min-h-[88svh] flex-col justify-end overflow-hidden pb-10 pt-36">
        <Image
          src={work.cover}
          alt={work.coverAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/50 via-paper/10 to-paper" />

        <div className="edge relative">
          <div className="flex items-center justify-between gap-6">
            <Link href="/work" className="label text-ink/60 hover:text-ink">
              ← All work
            </Link>
            <p className="label text-ink/60">
              {work.index} / {String(works.length).padStart(2, "0")}
            </p>
          </div>

          <div className="mt-16 md:mt-24">
            <p className="label text-ink/65">{work.category}</p>
            <h1 className="display mt-4 text-[clamp(3rem,11vw,10rem)] leading-[0.85]">
              {work.title}
            </h1>
            <p className="display-italic mt-4 text-xl text-ink/70 md:text-2xl">
              {work.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-ink/20 pt-5 sm:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <p className="label-sm text-ink/65">{item.label}</p>
                <p className="mt-2 text-sm text-ink/80">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="edge py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="label text-mute md:sticky md:top-28">Overview</p>
          </div>
          <div className="md:col-span-8 md:col-start-5">
            <Reveal>
              <p className="display text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.2]">
                {work.intro}
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-8 max-w-xl text-sm leading-relaxed text-ink/65">
                {work.summary}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Narrative */}
      <section className="edge border-t border-ink/10 py-16 md:py-24">
        <div className="flex flex-col gap-16 md:gap-24">
          {work.sections.map((section, index) => (
            <div key={section.title} className="grid gap-6 md:grid-cols-12">
              <div className="self-start md:col-span-3 md:sticky md:top-28">
                <p className="label-sm text-mute">
                  0{index + 1}
                </p>
                <h2 className="display mt-3 text-2xl md:text-3xl">
                  {section.title}
                </h2>
              </div>
              <div className="md:col-span-7 md:col-start-5">
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="text-sm leading-[1.85] text-ink/60 md:text-base [&+p]:mt-5"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="edge border-t border-ink/10 py-16 md:py-24">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="label text-mute">Plates</p>
            <h2 className="display mt-3 text-3xl md:text-4xl">
              From the series
            </h2>
          </div>
          <p className="label-sm hidden text-mute sm:block">
            Click any frame to enlarge
          </p>
        </div>
        <Gallery images={work.gallery} />
      </section>

      {/* Credits */}
      <section className="edge border-t border-ink/10 py-14">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="label text-mute md:col-span-3">Credits</p>
          <div className="md:col-span-7 md:col-start-5">
            <p className="text-sm leading-relaxed text-ink/65">
              {work.credits}
            </p>
            <p className="mt-6 text-xs text-mute">
              All photographs and text on this page are original work by Harsh Singh.
              Please ask before reproducing anything.
            </p>
          </div>
        </div>
      </section>

      {/* Next */}
      <Link
        href={`/work/${next.slug}`}
        className="group relative block h-[62svh] min-h-[420px] overflow-hidden border-t border-ink/10"
      >
        <Image
          src={next.cover}
          alt={next.coverAlt}
          fill
          sizes="100vw"
          className="object-cover opacity-55 transition-all duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:opacity-65"
        />
        <div className="absolute inset-0 bg-paper/65" />
        <div className="edge relative flex h-full flex-col justify-center">
          <p className="label text-ink/60">Next project</p>
          <h2 className="display mt-5 text-[clamp(2.75rem,9vw,8rem)] leading-[0.9]">
            {next.title}
          </h2>
          <p className="label-sm mt-6 text-ink/65">
            {next.category} · {next.year} → 
          </p>
        </div>
      </Link>
    </>
  );
}
