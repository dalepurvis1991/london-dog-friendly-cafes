export type Place = {
  name: string;
  slug: string;
  area: string;
  address: string;
  nearestTube?: string;
  website?: string;
  dogPolicy: string; // e.g. "Dogs welcome inside" / "Outside only"
  amenities: string[]; // e.g. "Outdoor seating", "Water bowls"
  blurb: string;
  updatedAt: string; // YYYY-MM-DD
};

export const PLACES: Place[] = [
  {
    name: "Example Dog-Friendly Cafe — Shoreditch",
    slug: "example-dog-friendly-cafe-shoreditch",
    area: "Shoreditch",
    address: "Shoreditch, London",
    nearestTube: "Old Street",
    website: "https://example.com",
    dogPolicy: "Dogs welcome (please check peak times)",
    amenities: ["Outdoor seating", "Water bowls"],
    blurb:
      "Casual spot with space for dogs. Always confirm current policy before visiting.",
    updatedAt: "2026-01-31",
  },
  {
    name: "Example Dog-Friendly Cafe — Soho",
    slug: "example-dog-friendly-cafe-soho",
    area: "Soho",
    address: "Soho, London",
    nearestTube: "Tottenham Court Road",
    website: "https://example.com",
    dogPolicy: "Outside seating only",
    amenities: ["Outdoor seating"],
    blurb:
      "Central option with outdoor seating where dogs are usually permitted.",
    updatedAt: "2026-01-31",
  },
];

export function listAreas(): string[] {
  return Array.from(new Set(PLACES.map((p) => p.area))).sort();
}
