export type PlayChapter = {
  number: string;
  slug: string;
  title: string;
  accent: string;
  subtitle: string;
  body: string;
  image: string;
  imageAlt: string;
  caption: string;
  meta: string;
};

export const playIntro = {
  kicker: "Five curiosities / one room",
  title: "Serious",
  accent: "about play.",
  body: "Photography, music, film, training and cars — the things I do when nobody is paying me to look.",
};

export const playChapters: PlayChapter[] = [
  {
    number: "01",
    slug: "photography",
    title: "Chasing",
    accent: "a frame.",
    subtitle: "A reason to look again.",
    body: "Photography gives me a reason to slow down. A change in light, a different angle, a small detail that almost disappears. The commissioned work pays for the film; this is where I remember why I started carrying a camera at all.",
    image: "/images/monsoon-02.jpg",
    imageAlt: "A figure crossing heavy rain at dusk under a streetlamp",
    caption: "Monsoon, Bundi, 2025.",
    meta: "35mm · Portra 400",
  },
  {
    number: "02",
    slug: "music",
    title: "Usually something",
    accent: "playing.",
    subtitle: "A soundtrack for the room.",
    body: "Music is part of how I spend a day. Sometimes it sits in the background; sometimes it gets my full attention. I keep a guitar within reach of the desk, mostly for the ten minutes between one task and the next.",
    image: "/images/play-guitar.jpg",
    imageAlt: "An acoustic guitar leaning against a weathered wall in a dim room",
    caption: "The guitar, between takes.",
    meta: "Studio, Jaipur",
  },
  {
    number: "03",
    slug: "film",
    title: "Moving pictures,",
    accent: "slowly.",
    subtitle: "The frame after the photograph.",
    body: "I started shooting small films because some places do not fit in a still. Nothing with a crew or a schedule — a camera, a tripod, and a long morning. The edit is where the work actually happens.",
    image: "/images/film-dunes.jpg",
    imageAlt: "Dunes at first light with a line of footprints leading to the horizon",
    caption: "First light, the last morning.",
    meta: "Digital · 24fps",
  },
  {
    number: "04",
    slug: "training",
    title: "A different kind of",
    accent: "effort.",
    subtitle: "Quiet mind. One more rep.",
    body: "The gym is time for a different kind of focus. Progress comes from showing up, paying attention, and doing the work again. It gives my week a rhythm that has nothing to do with a screen.",
    image: "/images/play-gym.jpg",
    imageAlt: "A quiet old gym interior in warm afternoon light",
    caption: "A different kind of focus.",
    meta: "Six days · No excuses",
  },
  {
    number: "05",
    slug: "cars",
    title: "An eye for",
    accent: "the machine.",
    subtitle: "Some roads clear your head.",
    body: "Cars bring together a lot of things I am drawn to: proportion, engineering, sound and character. I enjoy noticing the details that make one feel different from another — and then finding a way to photograph them.",
    image: "/images/night-01.jpg",
    imageAlt: "A vintage silver sports car on wet asphalt at night",
    caption: "After the rain, Mumbai.",
    meta: "Available light · 1/15s",
  },
];
