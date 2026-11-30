export type Experiment = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  status: string;
  cover: string;
  coverAlt: string;
  summary: string;
  intro: string;
  steps: { label: string; value: string }[];
  sections: { title: string; body: string[] }[];
  gallery: { src: string; alt: string; caption: string }[];
  note: string;
};

export const experimentsIntro = {
  kicker: "On the clock",
  title: "After",
  accent: "hours.",
  body: "When the day winds down, I keep making things. A few of them live here.",
};

export const experiments: Experiment[] = [
  {
    slug: "field-notes",
    index: "01",
    title: "Field Notes",
    subtitle: "A photobook, made by hand.",
    year: "2025",
    category: "Publication",
    status: "First edition sold out",
    cover: "/images/salt-01.jpg",
    coverAlt: "A lone figure on a white salt plain at dawn",
    summary:
      "A 96-page photobook gathering three years of travel photographs, sequenced in the studio and printed in a run of 300.",
    intro:
      "I had several thousand frames from the salt flats, the monsoon roads and the long drive between them, and no idea what they added up to. Making a book was the only way to find out.",
    steps: [
      { label: "Format", value: "96 pages · 240 × 300mm" },
      { label: "Edition", value: "300 copies, numbered" },
      { label: "Printer", value: "Kalakshetra Press, Jaipur" },
    ],
    sections: [
      {
        title: "Sequencing is the work",
        body: [
          "The first dummy took four months and was too long by half. I printed every frame at postcard size, cleared the studio floor, and moved them around for a week until the book started to breathe.",
          "The final sequence has no captions and no dates. Places are named only in the colophon. I wanted the photographs to be read as one long walk rather than a set of destinations.",
        ],
      },
      {
        title: "Made close to home",
        body: [
          "The book was printed forty minutes from the studio, on a warm uncoated stock that holds shadow detail without going muddy. Covers were foil-blocked by a small bindery in the old city.",
          "Three hundred copies, hand-numbered, with a signed print in the first fifty. It sold out in eleven weeks.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/salt-02.jpg",
        alt: "Cracked earth meeting salt flats",
        caption: "Spread 34–35, ground studies.",
      },
      {
        src: "/images/monsoon-01.jpg",
        alt: "Wet courtyard in the rain",
        caption: "Spread 62–63, the courtyard.",
      },
      {
        src: "/images/film-dunes.jpg",
        alt: "Dunes at dawn with footprints",
        caption: "The closing spread.",
      },
    ],
    note: "A second edition is being considered for 2027. Join the studio letter if you would like to hear when it opens.",
  },
  {
    slug: "silver-prints",
    index: "02",
    title: "Silver",
    subtitle: "Prints, made in the dark.",
    year: "2024 —",
    category: "Print studio",
    status: "Ongoing",
    cover: "/images/still-01.jpg",
    coverAlt: "Pears and a brass cup in hard window light",
    summary:
      "A small darkroom practice: fibre-based silver prints, editions of twelve, made from the studio’s own negatives.",
    intro:
      "A scanner is convenient. A darkroom is better. Silver is where I learned to see a print, and the reason I still shoot medium format for anything that matters.",
    steps: [
      { label: "Process", value: "Fibre-based silver gelatin" },
      { label: "Editions", value: "12 + 2 artist proofs" },
      { label: "Sizes", value: "30 × 40cm · 50 × 60cm" },
    ],
    sections: [
      {
        title: "One negative at a time",
        body: [
          "Each print is made individually, with its own test strips and its own dodging plan. Two prints from the same negative are never quite identical, which is the point rather than a flaw.",
          "The paper is a warm-tone fibre stock, selenium toned for depth. Prints are window-matted on 100% cotton board and signed on the reverse.",
        ],
      },
      {
        title: "Why it is slow",
        body: [
          "A good session produces four or five prints. The rest of the time is chemistry, washing and waiting. I like the waiting. It is the only part of my working life that cannot be sped up.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/still-01.jpg",
        alt: "Pears and brass cup",
        caption: "Three pears, silver gelatin, 30 × 40cm.",
      },
      {
        src: "/images/concrete-02.jpg",
        alt: "Temple corridor light",
        caption: "Corridor, silver gelatin, 50 × 60cm.",
      },
      {
        src: "/images/hero-portrait.jpg",
        alt: "Portrait in window light",
        caption: "Portrait study, artist proof.",
      },
    ],
    note: "Prints are available by request. Each comes with a signed certificate and a note on the process.",
  },
  {
    slug: "scan-archive",
    index: "03",
    title: "The Archive",
    subtitle: "Every negative, in one place.",
    year: "2023 —",
    category: "Archive",
    status: "1,842 frames catalogued",
    cover: "/images/concrete-02.jpg",
    coverAlt: "Carved stone corridor with a shaft of daylight",
    summary:
      "An ongoing private archive: every roll shot since 2019, scanned, catalogued and filed with the notes that go with it.",
    intro:
      "Somewhere around the four-hundredth roll I realised the archive was becoming the most valuable thing I owned. Not because of any single frame, but because of what the whole shelf remembers.",
    steps: [
      { label: "Holding", value: "1,842 frames · 386 rolls" },
      { label: "Scanner", value: "Noritsu HS-1800" },
      { label: "System", value: "Local-first, backed up twice" },
    ],
    sections: [
      {
        title: "A shelf, then a system",
        body: [
          "Every roll gets a number, a date, a place and a note written the same week it is developed — usually one honest sentence. The sentence matters more than the metadata.",
          "Files are stored locally, backed up to two drives in different rooms. Nothing important lives only in the cloud; archives are a physical commitment.",
        ],
      },
      {
        title: "Looking backwards",
        body: [
          "The archive is how I check my own eye. Frames I thought were failures five years ago are often the ones I would print now. The work does not change; the looking does.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/concrete-01.jpg",
        alt: "Concrete stairwell in strong light",
        caption: "Roll 0214, frame 08.",
      },
      {
        src: "/images/monsoon-02.jpg",
        alt: "Figure in the rain at dusk",
        caption: "Roll 0301, frame 22.",
      },
      {
        src: "/images/salt-02.jpg",
        alt: "Cracked earth texture",
        caption: "Roll 0268, frame 11.",
      },
    ],
    note: "The archive is private. Selected frames are published in the studio letter every few weeks.",
  },
  {
    slug: "light-table",
    index: "04",
    title: "Light Table",
    subtitle: "A small tool for a big decision.",
    year: "2026",
    category: "Tool",
    status: "In progress",
    cover: "/images/film-dunes.jpg",
    coverAlt: "Dunes at first light",
    summary:
      "A browser tool for planning a shoot around real sun positions — built because the existing apps were either too clever or too ugly.",
    intro:
      "I plan most shoots around one question: where will the sun be, and what will it be doing to this wall at four in the afternoon? Light Table answers that, and very little else.",
    steps: [
      { label: "Built with", value: "Next.js · MapLibre · Suncalc" },
      { label: "Status", value: "Private beta, four users" },
      { label: "Platform", value: "Browser, works offline" },
    ],
    sections: [
      {
        title: "One question, answered well",
        body: [
          "Drop a pin, pick a date, and see the sun’s path drawn over the map. Scrub the time and the shadow line moves across the street. It saves locations and exports a one-page plan as a PDF.",
          "There is no social feed, no AI assistant, no onboarding. It opens on a map and it works without an account.",
        ],
      },
      {
        title: "Built for the way I shoot",
        body: [
          "The first version was a spreadsheet and a compass. The second was a weekend of code. The third is the one I actually use, and the one I am slowly making fit for other people.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/film-dunes.jpg",
        alt: "Dunes with long shadows at dawn",
        caption: "Planning first light, four days out.",
      },
      {
        src: "/images/concrete-01.jpg",
        alt: "Hard shadow on a staircase",
        caption: "Noon, checking the stairwell.",
      },
      {
        src: "/images/night-01.jpg",
        alt: "Car at night on a wet street",
        caption: "After dark, a different problem.",
      },
    ],
    note: "A public version is planned for 2027. Until then, a small number of testers are welcome.",
  },
];

export function getExperiment(slug: string): Experiment | undefined {
  return experiments.find((experiment) => experiment.slug === slug);
}
