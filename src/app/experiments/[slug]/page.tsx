import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { experiments, getExperiment } from "@/content/experiments";
import { Gallery } from "@/components/gallery";
import { Reveal } from "@/components/reveal";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return experiments.map((experiment) => ({ slug: experiment.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const experiment = getExperiment(slug);
  if (!experiment) return { title: "Project not found" };

  return {
    title: experiment.title,
    description: experiment.summary,
    openGraph: {
      title: experiment.title,
      description: experiment.summary,
      images: [experiment.cover],
    },
  };
}

export default async function ExperimentPage({ params }: PageProps) {
  const { slug } = await params;
  const experiment = getExperiment(slug);
  if (!experiment) notFound();

  return (
    <>
      <section className="relative flex min-h-[76svh] flex-col justify-end overflow-hidden pb-10 pt-36">
        <Image
          src={experiment.cover}
          alt={experiment.coverAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-paper/50 via-paper/10 to-paper" />

        <div className="edge relative">
          <div className="flex items-center justify-between gap-6">
            <Link
              href="/experiments"
              className="label text-ink/60 hover:text-ink"
            >
              ← After hours
            </Link>
            <p className="label text-ink/60">
              {experiment.index} / {String(experiments.length).padStart(2, "0")}
            </p>
          </div>

          <div className="mt-16">
            <p className="label text-ink/65">
              {experiment.category} · {experiment.year}
            </p>
            <h1 className="display mt-4 text-[clamp(2.75rem,10vw,8.5rem)] leading-[0.86]">
              {experiment.title}
            </h1>
            <p className="display-italic mt-4 text-xl text-ink/70 md:text-2xl">
              {experiment.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="edge py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="label text-mute md:sticky md:top-28">The idea</p>
          </div>
          <div className="md:col-span-8 md:col-start-5">
            <Reveal>
              <p className="display text-[clamp(1.75rem,3.4vw,2.9rem)] leading-[1.2]">
                {experiment.intro}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-12 grid gap-6 border-t border-ink/10 pt-6 sm:grid-cols-3">
                {experiment.steps.map((step) => (
                  <div key={step.label}>
                    <p className="label-sm text-mute">{step.label}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">
                      {step.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="edge border-t border-ink/10 py-16 md:py-24">
        <div className="flex flex-col gap-14 md:gap-20">
          {experiment.sections.map((section, index) => (
            <div key={section.title} className="grid gap-6 md:grid-cols-12">
              <div className="self-start md:col-span-3 md:sticky md:top-28">
                <p className="label-sm text-mute">0{index + 1}</p>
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

      <section className="edge border-t border-ink/10 py-16 md:py-24">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            <p className="label text-mute">Plates</p>
            <h2 className="display mt-3 text-3xl md:text-4xl">
              A closer look
            </h2>
          </div>
          <p className="label-sm hidden text-mute sm:block">
            Click any frame to enlarge
          </p>
        </div>
        <Gallery
          images={experiment.gallery.map((image, index) => ({
            ...image,
            span: index === 0 ? "wide" : "tall",
          }))}
        />
      </section>

      <section className="edge border-t border-ink/10 py-14">
        <div className="grid gap-8 md:grid-cols-12">
          <p className="label text-mute md:col-span-3">Status</p>
          <div className="md:col-span-7 md:col-start-5">
            <p className="text-sm leading-relaxed text-ink/60">
              {experiment.note}
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <Link href="/experiments" className="label link-line text-ink/70">
                ← All after-hours projects
              </Link>
              <Link href="/contact" className="label link-line text-ink/70">
                Ask about this project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
