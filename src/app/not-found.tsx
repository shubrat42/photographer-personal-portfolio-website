import Link from "next/link";

export default function NotFound() {
  return (
    <section className="edge flex min-h-[88svh] flex-col justify-center pb-20 pt-36">
      <p className="label text-mute">Error 404</p>
      <h1 className="display mt-6 text-[clamp(3.5rem,13vw,12rem)] leading-[0.82]">
        This frame
        <br />
        <span className="display-italic">is empty.</span>
      </h1>
      <p className="mt-8 max-w-sm text-sm leading-relaxed text-ink/65">
        The page you were looking for is not here. It may have been moved, or it
        may never have been made.
      </p>
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        <Link href="/work" className="label link-line text-ink/80">
          See the work
        </Link>
        <Link href="/" className="label link-line text-ink/80">
          Back home
        </Link>
        <Link href="/contact" className="label link-line text-ink/80">
          Get in touch
        </Link>
      </div>
    </section>
  );
}
