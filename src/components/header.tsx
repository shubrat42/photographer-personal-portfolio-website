"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

const menuImages: Record<string, string> = {
  "/work": "/images/gallery/photos/06.jpg",
  "/gallery": "/images/gallery/photos/01.jpg",
  "/gallery/photos": "/images/gallery/photos/01.jpg",
  "/gallery/videos": "/images/gallery/photos/13.jpg",
  "/contact": "/images/gallery/photos/35.jpg",
};

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) setGalleryOpen(false);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[80] bg-ink/25 backdrop-blur-[2px] transition-opacity duration-500 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <header
        className={`fixed left-1/2 top-3 z-[90] w-[calc(100%-1.5rem)] -translate-x-1/2 transition-[max-width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:top-5 ${
          open ? "max-w-[36rem]" : "max-w-[23rem]"
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="overflow-hidden rounded-[14px] border border-ink/10 bg-cream/95 shadow-[0_22px_70px_-30px_rgba(22,18,13,0.45)] backdrop-blur-xl"
        >
          <div className="flex h-[68px] items-center justify-between gap-4 pl-5 pr-2">
            <Link
              href="/"
              aria-label={`${site.name} — home`}
              onClick={() => setOpen(false)}
              className="group flex min-w-0 items-baseline gap-2"
            >
              <span className="display text-[25px] leading-none tracking-[0.01em]">
                {site.name}
              </span>
              <span className="label-sm hidden text-mute transition-colors group-hover:text-ink md:inline">
                {site.role}
              </span>
            </Link>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group flex h-12 shrink-0 items-center gap-3 rounded-[9px] bg-ink pl-4 pr-3.5 text-paper transition-colors duration-300 hover:bg-ember"
            >
              <span className="label-sm">{open ? "Close" : "Menu"}</span>
              <span
                aria-hidden
                className={`relative block h-3 w-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  open ? "rotate-45" : ""
                }`}
              >
                <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
              </span>
            </button>
          </div>

          <div
            id="site-menu"
            aria-hidden={!open}
            inert={!open}
            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="max-h-[calc(100svh-7rem)] overflow-y-auto overscroll-contain border-t border-ink/10 px-5 pb-5 pt-1">
                <nav aria-label="Sections" className="flex flex-col">
                  {site.navigation.map((item, index) => {
                    if ("children" in item) {
                      const active = pathname.startsWith("/gallery");

                      return (
                        <div
                          key={item.label}
                          className={index === 0 ? "" : "border-t border-ink/10"}
                        >
                          <button
                            type="button"
                            onClick={() => setGalleryOpen((value) => !value)}
                            aria-expanded={galleryOpen}
                            aria-controls="gallery-submenu"
                            className="group flex w-full items-center py-3 text-left"
                          >
                            <span className="relative mr-3 h-[46px] w-16 shrink-0 overflow-hidden rounded-[5px] md:mr-0 md:h-[58px] md:w-0 md:opacity-0 md:transition-all md:duration-500 md:ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:mr-5 md:group-hover:w-[82px] md:group-hover:opacity-100">
                              <Image
                                src={menuImages["/gallery"]}
                                alt=""
                                fill
                                sizes="82px"
                                className="object-cover"
                              />
                            </span>

                            <span
                              className={`display flex-1 text-[clamp(1.7rem,7.4vw,3.35rem)] leading-none transition-colors duration-300 ${
                                active
                                  ? "text-ink"
                                  : "text-ink/65 group-hover:text-ink"
                              }`}
                            >
                              {item.label}
                            </span>

                            <span
                              className={`ml-4 flex items-center gap-3 ${
                                active ? "text-ember" : "text-mute"
                              }`}
                            >
                              <span className="label-sm">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span
                                aria-hidden
                                className={`text-[11px] leading-none transition-transform duration-500 ${
                                  galleryOpen ? "rotate-180" : ""
                                }`}
                              >
                                ⌄
                              </span>
                            </span>
                          </button>

                          <div
                            id="gallery-submenu"
                            aria-hidden={!galleryOpen}
                            inert={!galleryOpen}
                            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              galleryOpen
                                ? "grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <div className="min-h-0 overflow-hidden">
                              <div className="flex flex-col pb-4 pl-[4.75rem] pr-1 md:pl-1">
                                {item.children.map((child) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    onClick={() => setOpen(false)}
                                    className="group/sub flex items-center justify-between gap-4 border-t border-ink/10 py-3 first:border-t-0"
                                  >
                                    <span className="display text-[clamp(1.15rem,4vw,1.5rem)] leading-none text-ink/60 transition-colors duration-300 group-hover/sub:text-ink">
                                      {child.label}
                                    </span>
                                    <span
                                      aria-hidden
                                      className="label-sm text-mute transition-all duration-300 group-hover/sub:-translate-y-0.5 group-hover/sub:translate-x-0.5 group-hover/sub:text-ink"
                                    >
                                      ↗
                                    </span>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    }

                    const active =
                      pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                    const image = menuImages[item.href];

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`group flex items-center py-3 ${
                          index === 0 ? "" : "border-t border-ink/10"
                        }`}
                      >
                        <span className="relative mr-3 h-[46px] w-16 shrink-0 overflow-hidden rounded-[5px] md:mr-0 md:h-[58px] md:w-0 md:opacity-0 md:transition-all md:duration-500 md:ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:mr-5 md:group-hover:w-[82px] md:group-hover:opacity-100">
                          {image ? (
                            <Image
                              src={image}
                              alt=""
                              fill
                              sizes="82px"
                              className="object-cover"
                            />
                          ) : null}
                        </span>

                        <span
                          className={`display flex-1 text-[clamp(1.7rem,7.4vw,3.35rem)] leading-none transition-colors duration-300 ${
                            active
                              ? "text-ink"
                              : "text-ink/65 group-hover:text-ink"
                          }`}
                        >
                          {item.label}
                        </span>

                        <span
                          className={`label-sm ml-4 ${
                            active ? "text-ember" : "text-mute"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-3 border-t border-ink/10 pt-5">
                  <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
                    <div>
                      <p className="label-sm text-mute">Start a project</p>
                      <a
                        href={`mailto:${site.email}`}
                        className="link-line mt-2 inline-block text-base text-ink md:text-lg"
                      >
                        {site.email}
                      </a>
                    </div>
                    <p className="label-sm text-right leading-relaxed text-mute">
                      {site.based}
                      <br />
                      {site.availability}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-1.5">
                    {site.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex items-center justify-between gap-1 rounded-[7px] bg-ink px-2.5 py-3 text-paper transition-colors duration-300 hover:bg-ember"
                      >
                        <span className="text-[8px] uppercase tracking-[0.16em]">
                          {social.label}
                        </span>
                        <span
                          aria-hidden
                          className="hidden text-[10px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:inline"
                        >
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
