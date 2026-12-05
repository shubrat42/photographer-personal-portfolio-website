import type { Metadata } from "next";
import Link from "next/link";
import { galleryPhotos, photoSet } from "@/content/gallery";
import { PhotoWall } from "@/components/photo-wall";

export const metadata: Metadata = {
  title: "Photos",
  description:
    "Photographic gallery — sixty-one frames from a restaurant and hotel interiors shoot made in November 2024.",
};

export default function GalleryPhotosPage() {
  return (
    <>
      <section className="edge pb-12 pt-36 md:pb-16 md:pt-44">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <p className="label text-mute">{photoSet.kicker}</p>
          <p className="label text-mute">Section 02</p>
        </div>

        <h1 className="display mt-10 text-[clamp(3.25rem,12vw,11rem)] leading-[0.84]">
          Photos
          <span className="display-italic text-ember">.</span>
        </h1>

        <div className="mt-12 grid gap-10 border-t border-ink/15 pt-6 md:grid-cols-12">
          <p className="max-w-xl text-sm leading-relaxed text-ink/65 md:col-span-7 md:text-base">
            {photoSet.intro}
          </p>

          <div className="md:col-span-4 md:col-start-9">
            <p className="label-sm text-mute">In this set</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              {photoSet.count} frames — terrace, bar, dining room, kitchen,
              corridor and rooms. Open any frame to see it full screen.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/gallery/videos"
                className="label link-line self-start text-ink/70"
              >
                Videos ↗
              </Link>
              <Link
                href="/work"
                className="label link-line self-start text-ink/70"
              >
                Selected work ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PhotoWall photos={galleryPhotos} />

      <section className="edge flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 py-8">
        <p className="label-sm text-mute">
          {galleryPhotos.length} frames · November 2024
        </p>
        <Link href="/contact" className="label link-line text-ink/70">
          Commission something ↗
        </Link>
      </section>
    </>
  );
}
