export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  span?: "wide" | "tall" | "square";
};

export type WorkSection = {
  title: string;
  body: string[];
};

export type Work = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  client: string;
  role: string;
  location: string;
  cover: string;
  coverAlt: string;
  summary: string;
  intro: string;
  sections: WorkSection[];
  gallery: GalleryImage[];
  credits: string;
};

export const works: Work[] = [
  {
    slug: "monsoon-light",
    index: "01",
    title: "Monsoon Light",
    subtitle: "The city, holding its breath.",
    year: "2025",
    category: "Editorial",
    client: "Self-initiated",
    role: "Photography & sequencing",
    location: "Jaipur & Bundi, India",
    cover: "/images/monsoon-01.jpg",
    coverAlt:
      "A rain-soaked stone courtyard in Jaipur with a lone figure walking under an umbrella",
    summary:
      "A monsoon diary made across Jaipur, Bundi and the old road between them — photographs of a city that gets quieter when the rain arrives.",
    intro:
      "Every July the light in Rajasthan changes. It goes flat and close, the sky holds a pale lid over everything, and the streets fill with water and reflection. I wanted to photograph that weather rather than photograph around it.",
    sections: [
      {
        title: "Waiting for rain",
        body: [
          "The series began as a way to keep working through the slowest weeks of the year. I gave myself one rule: leave the house when the sky looks wrong, and stay out until it starts to rain.",
          "Most of the frames were made in the twenty minutes before a downpour, when the light is even and the city is still hurrying. Those minutes are worth more than a whole afternoon of clear weather.",
        ],
      },
      {
        title: "The streets go quiet",
        body: [
          "Rain changes how people use a street. Awnings become rooms, doorways become waiting places, and a courtyard that was crossed a hundred times a day becomes something you stop and look at.",
          "I worked with two lenses and a pocket full of plastic bags. The first frames of each roll were usually the honest ones — before I had found a composition, while I was still looking at what was actually there.",
        ],
      },
      {
        title: "Sequencing the diary",
        body: [
          "The edit moves from wide street scenes toward smaller, more private images: a glass on a ledge, a shoulder, a portrait by a window while the rain kept going outside. The weather is the subject, but the mood is the story.",
          "Twenty-two frames were printed for the first edition. Eleven are shown here.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/monsoon-01.jpg",
        alt: "Wet stone courtyard with a figure walking away under an umbrella",
        caption: "The old courtyard, first rain. Jaipur, July 2025.",
        span: "wide",
      },
      {
        src: "/images/monsoon-02.jpg",
        alt: "A person crossing heavy rain at dusk under a streetlamp",
        caption: "Crossing, 6.40pm. Bundi, July 2025.",
        span: "tall",
      },
      {
        src: "/images/hero-portrait.jpg",
        alt: "Portrait of a woman beside a tall window in warm light",
        caption: "Portrait with the window open, waiting out the storm.",
        span: "tall",
      },
      {
        src: "/images/still-02.jpg",
        alt: "A glass of water and folded linen on a plaster ledge",
        caption: "The last frame of the day.",
        span: "tall",
      },
    ],
    credits:
      "Photographs and text by Harsh Singh. 35mm and medium format, colour negative. First edition printed in Jaipur, 2025.",
  },
  {
    slug: "concrete-prayers",
    index: "02",
    title: "Concrete Prayers",
    subtitle: "Buildings that ask you to be still.",
    year: "2024",
    category: "Architecture",
    client: "Commissioned by Atelier North",
    role: "Photography",
    location: "Ahmedabad & Chandigarh, India",
    cover: "/images/concrete-01.jpg",
    coverAlt:
      "A brutalist concrete staircase and curved wall in hard midday sunlight",
    summary:
      "A study of concrete, shadow and the small ceremonies of moving through a building — made over four days in Ahmedabad and Chandigarh.",
    intro:
      "Modern Indian architecture is often photographed as sculpture, from a distance and in soft evening light. I wanted the opposite: to show how these buildings behave when you are inside them, when the sun is too bright and the concrete is too hot to touch.",
    sections: [
      {
        title: "The brief",
        body: [
          "Atelier North asked for a set of images to accompany an essay on civic modernism — not a catalogue of buildings, but a record of what it feels like to use one. We agreed on four days, two cities, and no lighting equipment.",
          "The constraint was useful. A building that has to be photographed with what the day gives you is a building that has already decided where the good light is.",
        ],
      },
      {
        title: "Following the shadow",
        body: [
          "I worked the same stairwell at three different hours and only kept the noonday frame, when the shadow cuts the wall in half and the handrail disappears into black. Stairs, corridors and thresholds do most of the work in this series.",
          "The concrete turned out to be the least interesting part. What I kept photographing was the way a person pauses at the edge of a shadow before stepping into it.",
        ],
      },
      {
        title: "A quieter edit",
        body: [
          "Eight frames were delivered, six are shown here. The essay ran them large and un-cropped, which was the right decision: these images need room around them.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/concrete-01.jpg",
        alt: "Hard shadow across a brutalist staircase",
        caption: "Stairwell, 1.05pm. Chandigarh, 2024.",
        span: "wide",
      },
      {
        src: "/images/concrete-02.jpg",
        alt: "Sunlit corridor between carved stone columns",
        caption: "Corridor, west light. Ahmedabad, 2024.",
        span: "tall",
      },
      {
        src: "/images/salt-02.jpg",
        alt: "Cracked earth forming an abstract grid",
        caption: "Ground study, the geometry at our feet.",
        span: "tall",
      },
    ],
    credits:
      "Commissioned by Atelier North for the essay ‘The Public Room’. Photographs by Harsh Singh, 2024. Medium format, colour negative.",
  },
  {
    slug: "night-shift",
    index: "03",
    title: "Night Shift",
    subtitle: "One car, one street, four in the morning.",
    year: "2026",
    category: "Automotive",
    client: "Private commission",
    role: "Photography & direction",
    location: "Mumbai, India",
    cover: "/images/night-01.jpg",
    coverAlt:
      "A vintage silver sports car on wet asphalt at night under a sodium streetlamp",
    summary:
      "A commission from a collector who wanted his car photographed the way he remembers driving it — at night, in the rain, with nowhere to be.",
    intro:
      "The brief arrived as a single sentence and a photograph from 1994. The car was to be photographed at night, on a real street, with the rain still on it. No studio, no smoke machine, no turntable.",
    sections: [
      {
        title: "The brief",
        body: [
          "We spent a week driving the same three kilometres of South Mumbai between midnight and dawn, waiting for a storm that never fully arrived. Most nights we came home with nothing.",
          "On the fourth night it rained properly. The street was empty, the tarmac went black and reflective, and the sodium lamps gave the paint a colour it does not have in daylight.",
        ],
      },
      {
        title: "Working at the edge of the light",
        body: [
          "These frames were made with available light and one small torch, held off-camera and bounced off a wall. A long lens kept the street compressed and the background simple.",
          "The car is never fully lit. A headlight, a wheel, the curve of a rear quarter — enough information for the eye to complete the rest. That felt closer to the memory than a clean product shot.",
        ],
      },
      {
        title: "The edit",
        body: [
          "Nine frames were printed at 60 × 90 cm for the owner’s garage. Three are shown here, alongside the route out of the city at 4.40am, which became the closing image of the set.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/night-01.jpg",
        alt: "Silver sports car on wet asphalt at night",
        caption: "Rear three-quarter, 2.12am. Mumbai, 2026.",
        span: "wide",
      },
      {
        src: "/images/night-02.jpg",
        alt: "Close detail of a round headlight and chrome bumper in the rain",
        caption: "Headlight, rain still on the paint.",
        span: "wide",
      },
      {
        src: "/images/film-dunes.jpg",
        alt: "Dunes at first light with a line of footprints",
        caption: "The route out of the city, 4.40am.",
        span: "wide",
      },
    ],
    credits:
      "Private commission, 2026. Photographs by Harsh Singh. 35mm, available light. Prints at Atelier Nine, Mumbai.",
  },
  {
    slug: "salt-and-distance",
    index: "04",
    title: "Salt & Distance",
    subtitle: "A white room with no walls.",
    year: "2023",
    category: "Landscape",
    client: "Commissioned by Meridian Review",
    role: "Photography",
    location: "Rann of Kutch, India",
    cover: "/images/salt-01.jpg",
    coverAlt:
      "A lone figure in a red shawl crossing the white salt desert at dawn",
    summary:
      "Photographs made over three mornings on the salt flats of Kutch, where the horizon disappears and distance becomes a colour.",
    intro:
      "There is a moment before sunrise on the salt flats when the ground and the sky are the same pale value, and the only thing that tells you where you are is a faint line of people walking out.",
    sections: [
      {
        title: "Scale, and the lack of it",
        body: [
          "Meridian Review asked for a photo essay about emptiness. I resisted the obvious frame — a tiny human in a vast white field — for two mornings before accepting that the obvious frame is obvious because it works.",
          "What changed the series was waiting for the light to be flat enough that the figure loses its outline. At that hour the salt is neither white nor grey, and the sky is not quite anywhere.",
        ],
      },
      {
        title: "Three mornings",
        body: [
          "I walked out before the salt workers each day, carrying one camera and a light meter that kept disagreeing with itself. The first morning was clear and useless. The second had mist. The third had both, for about nine minutes.",
          "The cracked ground studies came later, on the way back, when the sun was already too high and the landscape had stopped being romantic.",
        ],
      },
      {
        title: "What remains",
        body: [
          "The published edit ran to twelve pages. This selection keeps the sequence intact: wide, wide, detail, portrait, detail, wide. The endpoint is the same horizon we started with, which is the only honest way to end a series about distance.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/salt-01.jpg",
        alt: "A distant figure in red on a vast white salt plain at dawn",
        caption: "A figure in red, 6.50am. Little Rann, 2023.",
        span: "wide",
      },
      {
        src: "/images/salt-02.jpg",
        alt: "Cracked dry earth meeting a salt flat",
        caption: "Ground study, cracked salt and earth.",
        span: "tall",
      },
      {
        src: "/images/film-dunes.jpg",
        alt: "Dunes at first light with footprints leading to the horizon",
        caption: "The last morning, before the mist lifted.",
        span: "wide",
      },
    ],
    credits:
      "Commissioned by Meridian Review, 2023. Photographs and text by Harsh Singh. Medium format, colour negative. The series was printed in issue 14.",
  },
  {
    slug: "still",
    index: "05",
    title: "Still",
    subtitle: "A weekly exercise in looking.",
    year: "2025",
    category: "Still life",
    client: "Personal",
    role: "Photography",
    location: "The studio, Jaipur",
    cover: "/images/still-01.jpg",
    coverAlt: "Three pears and a brass cup on a dark table in hard window light",
    summary:
      "One afternoon a week, one window, whatever was on the table. A personal series about the smallest possible subject.",
    intro:
      "The studio has one good window. On Thursday afternoons, when the sun is low enough to come in at an angle, I put something on the table and photograph it until the light is gone.",
    sections: [
      {
        title: "The rule",
        body: [
          "Nothing bought for the photographs. Fruit from the kitchen, a glass, a piece of cloth, the guitar that lives in the corner. The constraint is the point: if the picture is boring, it is my fault and not the subject’s.",
          "Most weeks produce one usable frame. Some weeks produce none, which is also information about how I was looking.",
        ],
      },
      {
        title: "Working with one window",
        body: [
          "The light moves about four centimetres a minute. That is enough time to make two exposures and not enough time to change your mind twice, which has been a good education in deciding before you set up.",
          "I have stopped using a reflector. The shadow is the subject as much as the object is, and filling it in felt like explaining the joke.",
        ],
      },
      {
        title: "Where it goes",
        body: [
          "The series is ongoing and has no client. A selection of twelve prints was shown at a small group exhibition in Jaipur in late 2025, and a zine is in progress.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/still-01.jpg",
        alt: "Pears and a brass cup on a dark table",
        caption: "Three pears, one brass cup. Thursday, 4.30pm.",
        span: "wide",
      },
      {
        src: "/images/still-02.jpg",
        alt: "A glass and folded linen on a pale ledge",
        caption: "Glass and linen, the light almost gone.",
        span: "tall",
      },
      {
        src: "/images/play-guitar.jpg",
        alt: "An acoustic guitar leaning against a wall in a dim room",
        caption: "The guitar, between takes.",
        span: "wide",
      },
    ],
    credits:
      "Personal series, 2024–ongoing. Photographs by Harsh Singh. Medium format, available window light. Shown at the Jaipur Open, 2025.",
  },
];

export function getWork(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

export function getNextWork(slug: string): Work {
  const index = works.findIndex((work) => work.slug === slug);
  return works[(index + 1) % works.length];
}
