import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Photos",
  description:
    "The photographic side of the gallery — series, outtakes and frames made outside the commission.",
};

export default function GalleryPhotosPage() {
  return (
    <section className="edge pb-24 pt-36 md:pb-36 md:pt-44">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <p className="label text-mute">Gallery — Photos</p>
        <p className="label text-mute">Section 02</p>
      </div>

      <h1 className="display mt-10 text-[clamp(3.25rem,12vw,11rem)] leading-[0.84]">
        Photos
        <span className="display-italic text-ember">.</span>
      </h1>

      <div className="mt-12 grid gap-10 border-t border-ink/15 pt-6 md:grid-cols-12">
        <p className="max-w-md text-sm leading-relaxed text-ink/65 md:col-span-6 md:text-base">
          A room for the photographs themselves — series, outtakes and the
          frames that live between commissions. The walls are being prepared.
        </p>

        <div className="md:col-span-5 md:col-start-8">
          <p className="label-sm text-mute">Coming soon</p>
          <div className="mt-6 flex flex-col gap-3">
            <Link href="/gallery/videos" className="label link-line self-start text-ink/70">
              Videos ↗
            </Link>
            <Link href="/work" className="label link-line self-start text-ink/70">
              Selected work ↗
            </Link>
          </div>
        </div>
      </div>

      <p className="mt-20 border-t border-ink/10 pt-6 text-xs text-mute">
        In the meantime —{" "}
        <a href={`mailto:${site.email}`} className="link-line text-ink/70">
          {site.email}
        </a>
      </p>
    </section>
  );
}
