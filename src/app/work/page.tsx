import type { Metadata } from "next";
import { WorkIndex } from "@/app/work/work-index";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected photographic projects: portraits, architecture, landscapes, automotive commissions and studio still lifes.",
};

export default function WorkPage() {
  return (
    <>
      <section className="edge pb-14 pt-36 md:pb-20 md:pt-44">
        <p className="label text-mute">Selected work — 2023 to 2026</p>
        <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-end">
          <h1 className="display text-[clamp(3.5rem,11vw,10rem)] leading-[0.85] md:col-span-8">
            The work,
            <br />
            <span className="display-italic">in order.</span>
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-ink/65 md:col-span-4 md:pb-3">
            Five projects, four years, two continents and one studio. Each one
            is a place I was allowed to look at for a while.
          </p>
        </div>
      </section>

      <section className="edge pb-24 md:pb-36">
        <WorkIndex />
      </section>
    </>
  );
}
