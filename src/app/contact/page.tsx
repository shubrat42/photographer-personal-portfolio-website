import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/content/site";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Commissions, prints, editorial and collaborations. Write to Harsh Singh about what you are making.",
};

export default function ContactPage() {
  return (
    <>
      <section className="edge pb-24 pt-36 md:pb-32 md:pt-44">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label text-mute">Contact</p>

            <h1 className="display mt-6 text-[clamp(3.25rem,8.5vw,7.5rem)] leading-[0.85]">
              Let’s
              <br />
              <span className="display-italic">talk.</span>
            </h1>

            <p className="mt-8 max-w-sm text-sm leading-[1.85] text-ink/60 md:text-base">
              A commission, a print, a place worth photographing — or a
              project that does not have a name yet. Tell me what you are
              making and when it needs to exist.
            </p>

            <a
              href={`mailto:${site.email}`}
              className="link-line mt-10 inline-block text-lg text-ink md:text-xl"
            >
              {site.email}
            </a>

            <div className="mt-12 grid gap-6 border-t border-ink/10 pt-6 sm:grid-cols-2">
              <div>
                <p className="label-sm text-mute">Studio</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {site.based}
                  <br />
                  {site.scope}
                </p>
              </div>
              <div>
                <p className="label-sm text-mute">Availability</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {site.availability}
                  <br />
                  Replies within two days
                </p>
              </div>
            </div>

            <div className="mt-10">
              <p className="label-sm text-mute">Elsewhere</p>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {site.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-line text-sm text-ink/65 hover:text-ink"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="relative mt-12 aspect-[4/3] overflow-hidden bg-paper-2">
              <Image
                src="/images/gallery/photos/22.jpg"
                alt="Defocused lights and foliage in green and amber"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
              <p className="label-sm absolute bottom-3 left-3 bg-cream/85 px-2 py-1 text-ink/70 backdrop-blur-sm">
                The terrace, 2024
              </p>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <p className="label text-mute">Write a note</p>
            <div className="mt-8">
              <ContactForm />
            </div>

            <div className="mt-14 border-t border-ink/10 pt-6">
              <p className="label-sm text-mute">Good to know</p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink/65">
                <li>
                  — Travel is included for commissions in India; international
                  work is quoted separately.
                </li>
                <li>
                  — Half the fee is due on confirmation, the rest on delivery.
                </li>
                <li>
                  — Prints are made to order and ship within three weeks.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
