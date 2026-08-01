// Mock catalog data. In a real deployment this would come from a CMS or API;
// keeping it as a static module means the whole catalog ships in one small
// JSON-like chunk and needs no network round-trip to render.
export const products = [
  {
    slug: "argus-c3-brick",
    name: "Argus C3 \u201cThe Brick\u201d",
    era: "1946",
    format: "35mm rangefinder",
    price: 89,
    condition: "Fully serviced",
    specs: { lens: "50mm f/3.5 Cintar", shutter: "1/10\u20131/300s", meter: "None" },
    image: "https://images.unsplash.com/photo-1495707902641-75cac588d2e9?w=800&q=80",
    blurb:
      "The camera that taught a generation to load 35mm film. Boxy, indestructible, and still snappy on the shutter after eighty years.",
  },
  {
    slug: "canon-ae1-program",
    name: "Canon AE-1 Program",
    era: "1981",
    format: "35mm SLR",
    price: 145,
    condition: "CLA'd, new light seals",
    specs: { lens: "50mm f/1.8 FD", shutter: "2\u20131/1000s", meter: "TTL, working" },
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
    blurb:
      "Sharp, forgiving, and famous for a reason \u2014 the best-selling manual-focus SLR of all time, back in shooting condition.",
  },
  {
    slug: "yashica-mat-124g",
    name: "Yashica Mat-124G",
    era: "1970",
    format: "TLR, 120 medium format",
    price: 210,
    condition: "Fresh light seals, clean glass",
    specs: { lens: "80mm f/3.5 Yashinon", shutter: "1\u20131/500s", meter: "CdS, working" },
    image: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?w=800&q=80",
    blurb:
      "Twin-lens medium format at a fraction of a Rolleiflex. Waist-level finder, square negatives, unmistakable presence.",
  },
  {
    slug: "olympus-xa",
    name: "Olympus XA",
    era: "1979",
    format: "35mm rangefinder, pocket",
    price: 120,
    condition: "Light seals replaced",
    specs: { lens: "35mm f/2.8 F.Zuiko", shutter: "10s\u20131/500s", meter: "Aperture priority" },
    image: "https://images.unsplash.com/photo-1500051638674-ff996a0ec29e?w=800&q=80",
    blurb:
      "A clamshell rangefinder small enough to disappear in a coat pocket, sharp enough that you'll forget it's tiny.",
  },
  {
    slug: "pentax-k1000",
    name: "Pentax K1000",
    era: "1976",
    format: "35mm SLR",
    price: 110,
    condition: "Fully mechanical, tested",
    specs: { lens: "50mm f/2 SMC", shutter: "1\u20131/1000s", meter: "Match-needle" },
    image: "https://images.unsplash.com/photo-1583937443566-6fb8440d1927?w=800&q=80",
    blurb:
      "The photography-school workhorse. No auto-anything \u2014 just a meter needle, a shutter, and glass that still bites.",
  },
  {
    slug: "polaroid-sx-70",
    name: "Polaroid SX-70",
    era: "1972",
    format: "Instant, folding SLR",
    price: 175,
    condition: "Mechanically restored",
    specs: { lens: "116mm f/8", shutter: "Electronic", meter: "Auto-exposure" },
    image: "https://images.unsplash.com/photo-1526170375885-610cd8f2f6b4?w=800&q=80",
    blurb:
      "Folds flat into a leather-clad slab, opens into a real SLR. The instant camera that made instant photography respectable.",
  },
];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}
