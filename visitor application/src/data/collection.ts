export type CollectionItem = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  ingredients: string[];
  benefits: string[];
  usage: string[];
  accent: string;
  featured?: boolean;
};

export const collection: CollectionItem[] = [
  {
    id: "bridal-cone",
    name: "Bridal Cone",
    category: "Bridal",
    tagline: "Deep mahogany stains for the most sacred celebrations",
    description:
      "Our signature bridal formula is crafted for the moments that matter most — weddings, engagements, and ceremonial celebrations where stain depth defines the art.",
    ingredients: [
      "Premium Rajasthani henna powder",
      "Eucalyptus essential oil",
      "Clove bud extract",
      "Organic sugar syrup",
      "Distilled rose water",
    ],
    benefits: [
      "48-hour peak stain depth",
      "Bridal-grade precision tip",
      "Zero chemical additives",
      "Smooth, crack-free application",
    ],
    usage: [
      "Rest cone tip-down for 2 hours before use",
      "Apply thin layers for intricate patterns",
      "Allow 6–8 hours for maximum stain",
      "Seal with lemon-sugar after drying",
    ],
    accent: "#8A8E4B",
    featured: true,
  },
  {
    id: "instant-dark",
    name: "Instant Dark Cone",
    category: "Instant Dark",
    tagline: "Rich color in hours, not days",
    description:
      "Engineered for artists and clients who need depth on a timeline — events, photoshoots, and celebrations where time is precious but quality is not negotiable.",
    ingredients: [
      "Triple-sifted henna powder",
      "Black tea concentrate",
      "Lavender oil",
      "Natural henna release agents",
    ],
    benefits: [
      "Visible stain within 4 hours",
      "Consistent dark tone",
      "Ideal for events & photoshoots",
      "Travel-friendly size",
    ],
    usage: [
      "Warm hands before application",
      "Apply generously on palms",
      "Keep warm for faster oxidation",
      "Avoid water for 12 hours",
    ],
    accent: "#0E5B52",
    featured: true,
  },
  {
    id: "organic-cone",
    name: "Organic Cone",
    category: "Organic",
    tagline: "Pure earth, pure stain — nothing else",
    description:
      "For those who believe luxury begins with purity. Every ingredient is organic, every batch is small, and every stain is as natural as the earth it comes from.",
    ingredients: [
      "USDA organic henna leaves",
      "Cold-pressed jojoba oil",
      "Chamomile infusion",
      "Filtered spring water",
    ],
    benefits: [
      "Certified organic ingredients",
      "Hypoallergenic formula",
      "Gentle on sensitive skin",
      "Eco-conscious packaging",
    ],
    usage: [
      "Patch test 24 hours before use",
      "Store refrigerated after opening",
      "Best used within 30 days",
      "Apply to clean, dry skin",
    ],
    accent: "#5A7A3A",
  },
  {
    id: "custom-packs",
    name: "Custom Packs",
    category: "Bespoke",
    tagline: "Curated blends for every occasion",
    description:
      "Bespoke collections tailored to your vision — whether you're a bridal artist building a kit or planning a once-in-a-lifetime celebration.",
    ingredients: [
      "Mix of bridal & instant formulas",
      "Seasonal herb infusions",
      "Custom blend on request",
    ],
    benefits: [
      "Personalized formula selection",
      "Gift-ready luxury packaging",
      "Priority bridal consultation",
      "Dedicated artist support",
    ],
    usage: [
      "Consult with our team for your blend",
      "Includes usage guide booklet",
      "Ongoing WhatsApp support",
      "Crafted to your occasion",
    ],
    accent: "#C4A35A",
    featured: true,
  },
];
