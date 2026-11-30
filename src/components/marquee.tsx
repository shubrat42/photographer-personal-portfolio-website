import Image from "next/image";

export type MarqueeItem = {
  src: string;
  alt: string;
  caption?: string;
};

export function Marquee({ items }: { items: MarqueeItem[] }) {
  const row = [...items, ...items];

  return (
    <div className="marquee border-y border-ink/10 py-3">
      <div className="marquee-track items-center gap-3">
        {row.map((item, index) => (
          <figure
            key={`${item.src}-${index}`}
            className="relative h-[190px] w-[62vw] shrink-0 overflow-hidden bg-paper-2 sm:h-[240px] sm:w-[380px] md:h-[300px] md:w-[440px]"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(min-width: 768px) 440px, 62vw"
              className="object-cover"
            />
            {item.caption ? (
              <figcaption className="label-sm absolute bottom-3 left-3 bg-cream/85 px-2 py-1 text-ink/75 backdrop-blur-sm">
                {item.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
    </div>
  );
}
