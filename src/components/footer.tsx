import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-ink/10 bg-paper">
      <div className="edge py-20 md:py-28">
        <p className="label text-mute">Start a conversation</p>

        <Link href="/contact" className="group mt-8 block">
          <h2 className="display text-[clamp(3rem,10.5vw,10rem)] leading-[0.88]">
            Let’s make{" "}
            <span className="display-italic text-ember transition-opacity duration-500 group-hover:opacity-70">
              something.
            </span>
          </h2>
        </Link>

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href={`mailto:${site.email}`}
              className="link-line text-lg text-ink md:text-xl"
            >
              {site.email}
            </a>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ink/65">
              Commissions, prints, editorial and collaborations. Tell me what
              you are making and when it needs to exist.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 text-xs text-ink/60">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ember" />
              </span>
              {site.availability}
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="label-sm text-mute">Navigate</p>
            <ul className="mt-5 space-y-3">
              {site.navigation.map((item) =>
                "children" in item ? (
                  <li key={item.label}>
                    <span className="text-sm text-ink/70">{item.label}</span>
                    <ul className="mt-2 space-y-2 border-l border-ink/10 pl-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="link-line text-sm text-ink/70 transition-colors hover:text-ink"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="link-line text-sm text-ink/70 transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="label-sm text-mute">Elsewhere</p>
            <ul className="mt-5 space-y-3">
              {site.socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-line text-sm text-ink/70 transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <p className="label-sm mt-10 text-mute">Studio</p>
            <p className="mt-4 text-sm leading-relaxed text-ink/60">
              {site.based}
              <br />
              {site.scope}
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-5 border-t border-ink/10 pt-6 text-[11px] tracking-wide text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All photographs are the artist’s own.
          </p>
          <div className="flex items-center gap-8">
            <span>{site.tagline}</span>
            <a href="#top" className="link-line text-ink/60 hover:text-ink">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
