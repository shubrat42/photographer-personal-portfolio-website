"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type HeroSlide = {
  src: string;
  alt: string;
  position?: string;
};

type HeroSlideshowProps = {
  slides: HeroSlide[];
  interval?: number;
};

export function HeroSlideshow({
  slides,
  interval = 2000,
}: HeroSlideshowProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (reducedMotion.matches) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActive((index) => (index + 1) % slides.length);
    }, interval);

    return () => window.clearInterval(timer);
  }, [interval, slides.length]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-label="Featured photographs" role="group">
      {slides.map((slide, index) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={index === 0}
          sizes="100vw"
          data-active={index === active ? "true" : "false"}
          aria-hidden={index !== active}
          style={{ objectPosition: slide.position ?? "center" }}
          className="hero-slide object-cover"
        />
      ))}
    </div>
  );
}
