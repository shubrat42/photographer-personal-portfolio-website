export type FilmChapter = {
  id: string;
  number: string;
  kicker: string;
  title: string;
  accent: string;
  body: string;
  image: string;
  imageAlt: string;
  note: string;
};

export const film = {
  slug: "the-salt-road",
  title: "The Salt Road",
  kicker: "A short film in five passages",
  year: "2026",
  runtime: "5 chapters · 6 minutes",
  logline: "Some places deserve another world.",
  intro:
    "A film about distance, made over three mornings on the salt flats of Kutch. Photographed, cut and scored in the studio. Scroll to move through it.",
  credits: [
    { label: "Direction & photography", value: "Harsh Singh" },
    { label: "Edit", value: "Harsh Singh, with Aditi Rao" },
    { label: "Sound", value: "Field recordings, Kutch" },
    { label: "Grade", value: "Studio, Jaipur" },
    { label: "Featuring", value: "The salt workers of Little Rann" },
  ],
  chapters: [
    {
      id: "arrival",
      number: "01",
      kicker: "Arrival",
      title: "The ground",
      accent: "forgets itself.",
      body: "You drive out before the light has decided anything. For an hour there is no horizon, only a pale grey field that could be water or sky or neither. Then the sun comes up and the salt turns white, and you understand you have been walking on a mirror.",
      image: "/images/film-dunes.jpg",
      imageAlt: "Dunes at first light with long shadows",
      note: "Little Rann of Kutch · 6.05am",
    },
    {
      id: "scale",
      number: "02",
      kicker: "Scale",
      title: "A figure,",
      accent: "a distance.",
      body: "The first workers cross at six. From the road they are small enough to be mistakes in the frame. I photograph the space between us more than I photograph them — the ten minutes of walking that keeps changing shape as the light rises.",
      image: "/images/salt-01.jpg",
      imageAlt: "A distant figure in red crossing a white salt plain",
      note: "A figure in red · 6.50am",
    },
    {
      id: "surface",
      number: "03",
      kicker: "Surface",
      title: "Everything here",
      accent: "is a pattern.",
      body: "Salt cracks into polygons; mud dries into plates; footprints fill with brine and then disappear. The close frames were made on the way back, when the sun was already too high and the landscape had stopped being romantic.",
      image: "/images/salt-02.jpg",
      imageAlt: "Cracked salt earth forming abstract patterns",
      note: "Ground study · 9.20am",
    },
    {
      id: "heat",
      number: "04",
      kicker: "Heat",
      title: "By noon it is",
      accent: "a white room.",
      body: "There is no shade anywhere. The camera gets hot to the touch and the light meter gives up. We stop shooting and sit under the jeep, and the sound of the wind across the salt becomes the only thing worth recording.",
      image: "/images/film-noon.jpg",
      imageAlt:
        "A blinding white salt flat at noon with heat shimmer on the horizon",
      note: "Ambient recording · 12.40pm",
    },
    {
      id: "return",
      number: "05",
      kicker: "Return",
      title: "You take",
      accent: "the silence home.",
      body: "The drive back is the same road in the other direction and it looks nothing like it did. I keep one frame from the last morning — a line of footprints ending where the mist begins. It is the whole film in a single photograph.",
      image: "/images/hero-portrait.jpg",
      imageAlt: "A quiet portrait in warm window light",
      note: "The last morning · 7.15am",
    },
  ] as FilmChapter[],
};
