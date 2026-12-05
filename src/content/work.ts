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
    slug: "the-terrace",
    index: "01",
    title: "The Terrace",
    subtitle: "Tables under an open sky.",
    year: "2024",
    category: "Hospitality",
    client: "Modern, Family Restaurant & Residence",
    role: "Photography",
    location: "Maharashtra, India",
    cover: "/images/gallery/photos/01.jpg",
    coverAlt:
      "Long covered terrace with tables set between planting and a green-lit stone floor",
    summary:
      "A covered terrace photographed end to end — steel frame, brick, cane chairs and a stone floor that turns green once the lights are on.",
    intro:
      "The terrace is the room the building is arranged around: a steel frame over a stone floor, tables in long rows, planting down one edge and the road just past it. I photographed it through one afternoon and again after dark, when the lights changed the colour of everything that had been grey.",
    sections: [
      {
        title: "Long lines",
        body: [
          "Everything here runs away from the camera. The rows of tables, the roof beams, the paving joints and the line of planters all point the same way, so most of the set is built on a single vanishing point and a floor that carries the eye out of the frame.",
          "I worked from the aisle rather than the tables, which keeps the chairs at an angle and gives the empty room something to do. Taken from the side, the same room closes up and the depth disappears.",
        ],
      },
      {
        title: "Brick and cane",
        body: [
          "Up close the terrace is three materials: red brick, cane, and pale timber. The cane backs throw a shadow pattern that changes as the sun drops, and once the lamps come on the pattern moves onto the floor instead.",
          "These frames were made at the slower end of the day, when the tables were laid but not yet used, and the only movement was a fan and the light.",
        ],
      },
      {
        title: "The edge of the frame",
        body: [
          "The last frames step outside the seating: the courtyard, the wishing well, the sign at the entrance and the hedge the light spills onto. A restaurant is also a front door, a car park and a name in the dark.",
          "Photographed as a set, the terrace reads as one continuous room that begins at the road and ends at the bar.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/gallery/photos/03.jpg",
        alt: "Courtyard terrace with planting, red planters and daylight beyond the roof",
        caption: "The courtyard, looking back toward daylight. 2024.",
        span: "wide",
      },
      {
        src: "/images/gallery/photos/08.jpg",
        alt: "Terrace tables along a brick wall with cane-backed chairs",
        caption: "Brick wall, cane backs, late afternoon.",
        span: "tall",
      },
      {
        src: "/images/gallery/photos/12.jpg",
        alt: "Terrace laid for service, the sky still bright beyond the roof",
        caption: "Laid for service, an hour before the lights.",
        span: "wide",
      },
    ],
    credits:
      "Photographed on site in November 2024. Canon EOS R, available light, colour.",
  },
  {
    slug: "the-bar",
    index: "02",
    title: "The Bar",
    subtitle: "Bottles, lit from behind.",
    year: "2024",
    category: "Hospitality",
    client: "Modern, Family Restaurant & Residence",
    role: "Photography",
    location: "Maharashtra, India",
    cover: "/images/gallery/photos/05.jpg",
    coverAlt:
      "Brick arch filled with lit bottles, seen square on",
    summary:
      "The bar at the back of the building: an arch of lit bottles, mirrored glass overhead, and one frame of actual work.",
    intro:
      "Every room in the building leads to this one. The bar sits behind a brick arch filled with bottles that are lit from the shelf, which means the brightest thing in the room is also the thing nobody is meant to look at directly.",
    sections: [
      {
        title: "The shelves",
        body: [
          "The arch is a display case pretending to be structure. Bottles stand in rows on lit shelves, pale spirits low and darker ones high, and the whole thing is held together by the curve.",
          "Photographed straight on it becomes a pattern. Photographed from the side, the shelves disappear and you get the counter, the stools and the angle of the mirror instead.",
        ],
      },
      {
        title: "Where the light comes from",
        body: [
          "Almost all of the light in these frames is coming from inside the furniture — shelf strips, a lit canopy above the counter, a screen in the corner. Nothing was added.",
          "That is a constraint worth keeping: a room that lights itself tells you where people are supposed to stand, and the photographs get easier once you agree with it.",
        ],
      },
      {
        title: "One frame of work",
        body: [
          "The set ends with a bartender making a drink: yellow shirt, steel shaker, bottles blurred behind him. After a run of empty rooms, a pair of hands is enough to change the temperature of the whole series.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/gallery/photos/06.jpg",
        alt: "Bar counter with stools and an angled mirrored canopy above",
        caption: "The counter, under the mirrored canopy.",
        span: "wide",
      },
      {
        src: "/images/gallery/photos/07.jpg",
        alt: "Back bar with a red cabinet, bottles and a television screen",
        caption: "Back bar, red cabinet, one screen still on.",
        span: "tall",
      },
      {
        src: "/images/gallery/photos/46.jpg",
        alt: "Bartender in a yellow shirt pouring a drink at a lit back bar",
        caption: "The last frame of the night.",
        span: "tall",
      },
    ],
    credits:
      "Photographed on site in November 2024. Canon EOS R, available light, colour.",
  },
  {
    slug: "the-dining-room",
    index: "03",
    title: "The Dining Room",
    subtitle: "Blue chairs, red banquettes.",
    year: "2024",
    category: "Interiors",
    client: "Modern, Family Restaurant & Residence",
    role: "Photography",
    location: "Maharashtra, India",
    cover: "/images/gallery/photos/23.jpg",
    coverAlt:
      "Long dining table with blue chairs, shot vertically into the room",
    summary:
      "Two dining rooms, one palette: pale timber, grey upholstery, teal chairs and a long run of pendant light.",
    intro:
      "There are two dining rooms in the building and they are dressed almost identically, which made the set about the differences instead: where the ceiling drops, where the arches appear, which room keeps its daylight and which one has none at all.",
    sections: [
      {
        title: "The blue chairs",
        body: [
          "Teal upholstery is the only saturated colour in the room, so it does most of the compositional work. A row of chairs turns a flat wall into a rhythm, and one chair pulled out of line is enough to make the frame feel used.",
          "I shot the long table from the aisle rather than the head, which keeps the chairs overlapping and the room reading as one space instead of a series of place settings.",
        ],
      },
      {
        title: "Two registers of light",
        body: [
          "The front room has windows and a pale ceiling, and stays cool until the sun drops. The back room has no daylight at all; it runs on pendants and a run of small lamps along the wall, and warms up immediately.",
          "Photographed in sequence, the two rooms behave like different times of day, which is why the edit moves from one to the other rather than mixing them.",
        ],
      },
      {
        title: "Quiet hours",
        body: [
          "Nothing here was styled. The tables were as they were left between services, which is why the frames have a few chairs at the wrong angle and a menu on a table.",
          "That small disorder is the difference between a photograph of a restaurant and a photograph of a showroom.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/gallery/photos/28.jpg",
        alt: "Dining hall framed by arched windows and hanging lamps",
        caption: "The front room, framed by its arches.",
        span: "wide",
      },
      {
        src: "/images/gallery/photos/31.jpg",
        alt: "Dining room lit by a run of pendant lamps above red banquettes",
        caption: "Pendants over the banquettes.",
        span: "wide",
      },
      {
        src: "/images/gallery/photos/19.jpg",
        alt: "Dining hall with grey upholstered chairs and pale timber tables",
        caption: "Grey upholstery, pale timber, no daylight.",
        span: "tall",
      },
    ],
    credits:
      "Photographed on site in November 2024. Canon EOS R, available light, colour.",
  },
  {
    slug: "upstairs",
    index: "04",
    title: "Upstairs",
    subtitle: "Corridor, room, basin.",
    year: "2024",
    category: "Interiors",
    client: "Modern, Family Restaurant & Residence",
    role: "Photography",
    location: "Maharashtra, India",
    cover: "/images/gallery/photos/36.jpg",
    coverAlt: "Long hotel corridor narrowing toward a lit doorway",
    summary:
      "The residential floor above the restaurant — one long corridor, the guest rooms off it, and the small bathrooms in between.",
    intro:
      "Upstairs is a different building in the same shell. The ceiling drops, the windows nearly disappear, and every surface is warm because all the light is coming from lamps on the walls.",
    sections: [
      {
        title: "The corridor",
        body: [
          "A corridor is the easiest photograph in a hotel and the least interesting, unless you let it go on. I kept the far doorway small and lit and the near end dark, so the frame is mostly about distance.",
          "One exposure, held steady: the length only works if the verticals stay true and the ceiling line is unbroken.",
        ],
      },
      {
        title: "Space for one",
        body: [
          "The rooms are small, so the camera stayed in the doorway and let the bed take the wall. Warm sconces either side of a padded headboard, a curtain that reaches the floor, and a bench at the foot of the bed.",
          "Made at night, with the ceiling light off and only the reading lamps on, which is how the rooms are actually used.",
        ],
      },
      {
        title: "Bathrooms",
        body: [
          "The bathrooms are the quietest part of the set: one basin, one mirror, one line of tile. Round mirror, square tile, warm light — photographing them straight on was enough.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/gallery/photos/39.jpg",
        alt: "Bed with a pale headboard and warm wall lights",
        caption: "A room with the reading lamps on.",
        span: "wide",
      },
      {
        src: "/images/gallery/photos/42.jpg",
        alt: "Twin beds under warm reading lights in a guest room",
        caption: "Two beds, one switch.",
        span: "wide",
      },
      {
        src: "/images/gallery/photos/45.jpg",
        alt: "Round mirror above a white basin against tiled walls",
        caption: "Basin and mirror, the warmest corner upstairs.",
        span: "tall",
      },
    ],
    credits:
      "Photographed on site in November 2024. Canon EOS R, available light, colour.",
  },
  {
    slug: "service",
    index: "05",
    title: "Service",
    subtitle: "The parts you don't book.",
    year: "2024",
    category: "Documentary",
    client: "Modern, Family Restaurant & Residence",
    role: "Photography",
    location: "Maharashtra, India",
    cover: "/images/gallery/photos/33.jpg",
    coverAlt:
      "Open kitchen with stainless counters and a bright extraction hood",
    summary:
      "Behind the tables: the pass, the seafood tank, the entrance the guests never look at twice.",
    intro:
      "The last part of the shoot left the dining rooms and went where the work happens — a kitchen pass under white light, a tank lit red and blue, and a reception desk with a wall of plates behind it.",
    sections: [
      {
        title: "The pass",
        body: [
          "Stainless steel, an extraction hood, a run of containers and one strip of white light. The kitchen is the only room in the building that is not designed for photographs, which is exactly why it was worth including.",
          "Handheld, high ISO, no flash: the frame is grainy and slightly warm, and it is the only picture in the set that sounds like anything.",
        ],
      },
      {
        title: "The tank",
        body: [
          "The seafood tank sits at the back of the room in coloured light, with the day's fish laid out on ice beside it. Red and blue on the same surface is a difficult colour combination to hold together; photographed straight on it becomes the most graphic image in the series.",
        ],
      },
      {
        title: "The entrance",
        body: [
          "The set closes where the guests start: the plate wall, the chandelier, the orange sofa and the front desk. After the kitchen, the entrance looks like it belongs to a different building, which is the point of an entrance.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/gallery/photos/44.jpg",
        alt: "Seafood tank lit blue and red, with fish laid on ice",
        caption: "The tank, red and blue.",
        span: "wide",
      },
      {
        src: "/images/gallery/photos/34.jpg",
        alt: "Crystal chandelier and a wall of plates above the entrance",
        caption: "Chandelier, and the wall of plates.",
        span: "tall",
      },
      {
        src: "/images/gallery/photos/38.jpg",
        alt: "Reception desk with a member of staff and an orange sofa",
        caption: "The desk, at the end of the shoot.",
        span: "wide",
      },
    ],
    credits:
      "Photographed on site in November 2024. Canon EOS R, available light, colour.",
  },
];

export function getWork(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

export function getNextWork(slug: string): Work {
  const index = works.findIndex((work) => work.slug === slug);
  return works[(index + 1) % works.length];
}
