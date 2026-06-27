// Central site configuration — single source of truth for contact, hours, links.

export const site = {
  name: "Grandma's Kitchen",
  nameVi: "Bếp Bà Ngoại",
  since: 2019,
  tagline: "Vietnamese & French Home Cooking",
  location: "Phú Quốc, Vietnam",
  address: {
    line1: "118/3 Trần Hưng Đạo, Khu Phố 7",
    line2: "Thị Trấn Dương Đông, Phú Quốc",
    region: "An Giang, Vietnam",
    full: "118/3 Trần Hưng Đạo, Khu Phố 7, Thị Trấn Dương Đông, Phú Quốc, An Giang, Vietnam",
  },
  phones: [
    { label: "085 60 30 399", tel: "+84856030399" },
    { label: "0798 000 953", tel: "+84798000953" },
  ],
  whatsapp: "84798000953",
  email: "grandmasgrouphuquoc@gmail.com",
  instagram: {
    handle: "grandmaskitchen.pq",
    url: "https://www.instagram.com/grandmaskitchen.pq/",
  },
  hours: {
    days: "Monday – Sunday",
    lunch: "11:00 – 15:00",
    dinner: "17:00 – 22:00",
  },
  // Embedded map uses OpenStreetMap — no API key, embeds anywhere (Google's
  // keyless iframe is blocked by X-Frame-Options). Marker sits on the
  // Trần Hưng Đạo strip in Dương Đông; the directions link below uses the
  // exact text address via Google Maps.
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=103.9540%2C10.2040%2C103.9690%2C10.2140&layer=mapnik&marker=10.2090%2C103.9615",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=118%2F3+Tr%E1%BA%A7n+H%C6%B0ng+%C4%90%E1%BA%A1o%2C+D%C6%B0%C6%A1ng+%C4%90%C3%B4ng%2C+Ph%C3%BA+Qu%E1%BB%91c",
} as const;

// `key` indexes into the translated nav labels (see lib/i18n/strings.ts).
export const nav = [
  { key: "story", href: "#story" },
  { key: "menu", href: "#menu" },
  { key: "gallery", href: "#gallery" },
  { key: "visit", href: "#visit" },
] as const;
