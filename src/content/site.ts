export const site = {
  name: "Harsh Singh",
  role: "Photographer",
  tagline: "Light, held.",
  description:
    "Harsh Singh is a photographer working between Jaipur and the rest of the world — portraits, architecture and quiet landscapes, mostly on film.",
  email: "studio@harshsingh.photo",
  based: "Jaipur, India",
  scope: "Working worldwide",
  availability: "Booking commissions — 2027",
  navigation: [
    { label: "Work", href: "/work" },
    {
      label: "Gallery",
      children: [
        { label: "Photos", href: "/gallery/photos" },
        { label: "Videos", href: "/gallery/videos" },
      ],
    },
    { label: "Contact", href: "/contact" },
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Vimeo", href: "https://vimeo.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
  ],
} as const;

export type NavItem = (typeof site.navigation)[number];
export type NavLink = { label: string; href: string };
