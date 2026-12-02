import { Product, StoreCategory, StoreReview } from "./client";

export const FALLBACK_CATEGORIES: StoreCategory[] = [
  { id: "c1111111-0001-4000-8000-000000000001", name: "Devotional & Sacred Art", slug: "devotional-art" },
  { id: "c1111111-0002-4000-8000-000000000002", name: "Portraits & Figurative Works", slug: "portraits-figurative" },
  { id: "c1111111-0003-4000-8000-000000000003", name: "Landscapes, Still Life & Heritage", slug: "nature-heritage" },
  { id: "c1111111-0004-4000-8000-000000000004", name: "Kalighat Pat & Painted Textiles", slug: "folk-textiles" },
  { id: "c1111111-0005-4000-8000-000000000005", name: "3D Relief & Bottle Craft", slug: "bottle-art-craft" },
];

const CAT = {
  devotional: FALLBACK_CATEGORIES[0],
  portraits: FALLBACK_CATEGORIES[1],
  nature: FALLBACK_CATEGORIES[2],
  folk: FALLBACK_CATEGORIES[3],
  craft: FALLBACK_CATEGORIES[4],
};

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: "d1000001-0001-4000-8000-000000000001",
    name: "Silver & Cobalt Maa Kali Mukh",
    slug: "silver-cobalt-maa-kali-mukh",
    description:
      "Striking original devotional painting of Maa Kali against a deep cobalt blue background, accented with metallic silver filigree details and fresh crimson hibiscus blossoms.",
    basePrice: 0,
    isFeatured: true,
    categoryId: CAT.devotional.id,
    category: CAT.devotional,
    media: [
      {
        id: "m-d1-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.50 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Acrylic, Metallic Ink & Floral Impasto" },
      { label: "Artist", value: "Sudeshna Chakraborty (2023)" },
      { label: "Style", value: "Devotional Mixed Media Canvas" },
      { label: "Framing", value: "Available Unframed or Custom Framed" },
    ],
  },
  {
    id: "d1000001-0002-4000-8000-000000000002",
    name: "Crimson & Gold Bengali Portrait",
    slug: "crimson-portrait-bengali-woman",
    description:
      "Vibrant expressive palette-knife and brushwork portrait of a Bengali woman adorned in crimson sindoor and gold accents, bursting with warm vermilion and chartreuse texture.",
    basePrice: 0,
    isFeatured: true,
    categoryId: CAT.portraits.id,
    category: CAT.portraits,
    media: [
      {
        id: "m-d2-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.45.48 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Expressive Acrylic & Palette Knife on Canvas" },
      { label: "Artist", value: "Sudeshna Chakraborty (2025)" },
      { label: "Style", value: "Contemporary Figurative Portraiture" },
      { label: "Framing", value: "Gallery Edge / Custom Framing Available" },
    ],
  },
  {
    id: "d1000001-0003-4000-8000-000000000003",
    name: "Pair of Handcrafted 3D Gold Relief Bottles",
    slug: "pair-gold-3d-relief-art-bottles",
    description:
      "Hand-sculpted upcycled glass decor bottles featuring raised 3D clay roses on a gilded gold base paired with a cascading golden coin-tree bottle.",
    basePrice: 0,
    isFeatured: true,
    categoryId: CAT.craft.id,
    category: CAT.craft,
    media: [
      {
        id: "m-d3-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.41.24 AM (2).jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "3D Sculpted Clay Relief & Metallic Finish on Glass" },
      { label: "Artist", value: "Indradhonu Craft Atelier" },
      { label: "Care", value: "Protected with Weatherproof Lacquer Seal" },
      { label: "Type", value: "Home & Mantelpiece Decor Craft" },
    ],
  },
  {
    id: "d1000001-0004-4000-8000-000000000004",
    name: "Hand-Painted Folk Elephant Canvas Tote",
    slug: "hand-painted-elephant-tote-bag",
    description:
      "Wearable Bengal folk art on sturdy natural cotton canvas featuring a ceremonial painted elephant surrounded by hand-brushed floral vines.",
    basePrice: 0,
    isFeatured: true,
    categoryId: CAT.folk.id,
    category: CAT.folk,
    media: [
      {
        id: "m-d4-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.47.38 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Wash-Safe Fabric Paint on Heavy Cotton Canvas" },
      { label: "Artist", value: "Indradhonu Textile Atelier" },
      { label: "Style", value: "Customised Bengali Folk Motif" },
      { label: "Type", value: "Everyday Hand-Painted Carry Bag" },
    ],
  },
  {
    id: "d1000001-0005-4000-8000-000000000005",
    name: "Cobalt Glacial Peak & Reflection",
    slug: "glacial-cobalt-peak-reflection",
    description:
      "Dramatic sapphire and Prussian blue alpine mountain landscape reflected cleanly across still glacial waters beneath radiant polar skies.",
    basePrice: 0,
    isFeatured: true,
    categoryId: CAT.nature.id,
    category: CAT.nature,
    media: [
      {
        id: "m-d5-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.51 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Acrylic & Textured Brushwork on Canvas" },
      { label: "Artist", value: "Sudeshna Chakraborty (2025)" },
      { label: "Style", value: "Monochromatic Cobalt Landscape" },
      { label: "Framing", value: "Ready for Framing on Request" },
    ],
  },
  {
    id: "d1000001-0006-4000-8000-000000000006",
    name: "Kalighat Pat — Maa Parvati & Baby Ganesha",
    slug: "kalighat-pat-parvati-ganesha",
    description:
      "Authentic handmade Kalighat Pat painting on rich ochre ground depicting Maa Parvati cradling infant Ganesha, framed in bold sweeping folk contours and luminous highlights.",
    basePrice: 0,
    isFeatured: true,
    categoryId: CAT.folk.id,
    category: CAT.folk,
    media: [
      {
        id: "m-d6-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.41.24 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Traditional Kalighat Tempera on Ochre Paper" },
      { label: "Artist", value: "Indradhonu Folk Atelier" },
      { label: "Style", value: "19th-Century Bengal Kalighat Pat" },
      { label: "Framing", value: "Mount Board or Wooden Frame Options" },
    ],
  },
  {
    id: "d1000001-0007-4000-8000-000000000007",
    name: "Compassionate Embrace — Mother Teresa",
    slug: "mother-teresa-portrait-painting",
    description:
      "Warm realistic portrait capturing Kolkata's beloved Saint Mother Teresa gently cradling a child in a bright red tunic.",
    basePrice: 0,
    isFeatured: true,
    categoryId: CAT.devotional.id,
    category: CAT.devotional,
    media: [
      {
        id: "m-d7-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.56 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Oil & Acrylic Portraiture" },
      { label: "Artist", value: "Sudeshna Chakraborty (2022)" },
      { label: "Style", value: "Kolkata Heritage & Humanist Realism" },
      { label: "Framing", value: "Custom Framing Available" },
    ],
  },
  {
    id: "d1000001-0008-4000-8000-000000000008",
    name: "Santiniketan Village Stream Fabric Panel",
    slug: "santiniketan-village-fabric-hanging",
    description:
      "Hand-painted Bengal Santiniketan-style wall hanging on woven cloth depicting village women fetching water beneath blossoming spring trees.",
    basePrice: 0,
    isFeatured: true,
    categoryId: CAT.folk.id,
    category: CAT.folk,
    media: [
      {
        id: "m-d8-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.41.22 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Fabric Pigments on Woven Cotton Cloth" },
      { label: "Artist", value: "Indradhonu Textile Atelier" },
      { label: "Style", value: "Santiniketan Alpona & Folk Narrative" },
      { label: "Type", value: "Wall Hanging Tapestry" },
    ],
  },
  {
    id: "d1000001-0009-4000-8000-000000000009",
    name: "Antique Bronze 3D Rose Relief Bottle",
    slug: "antique-bronze-rose-relief-bottle",
    description:
      "Sculpted mixed-media art bottle richly textured in antique bronze patina with cascading clay roses and leaves, finished with braided twine collar.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.craft.id,
    category: CAT.craft,
    media: [
      {
        id: "m-d9-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.47.39 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Sculpted 3D Clay Relief & Metallic Patina on Glass" },
      { label: "Artist", value: "Indradhonu Craft Atelier" },
      { label: "Type", value: "Handcrafted Home Decor Vase / Sculpture" },
      { label: "Finish", value: "Distressed Antique Bronze Varnish" },
    ],
  },
  {
    id: "d1000001-0010-4000-8000-000000000010",
    name: "Antique Copper 3D Butterfly & Basketweave Bottle",
    slug: "antique-copper-butterfly-bottle",
    description:
      "Textured recycled glass bottle featuring woven basketweave relief base, sculpted botanical blossoms, and a fluttering relief butterfly in antique copper metallic finish.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.craft.id,
    category: CAT.craft,
    media: [
      {
        id: "m-d10-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.47.39 AM (1).jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "3D Clay Sculpture, Jute & Copper Metallic Paint on Glass" },
      { label: "Artist", value: "Indradhonu Craft Atelier" },
      { label: "Type", value: "Upcycled Decorative Table Accent" },
      { label: "Finish", value: "Hand-rubbed Metallic Copper Sheen" },
    ],
  },
  {
    id: "d1000001-0011-4000-8000-000000000011",
    name: "Portrait of Princess Diana",
    slug: "princess-diana-portrait-painting",
    description:
      "Classic realistic portrait study of Princess Diana in emerald collar against a deep painterly indigo and teal backdrop.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.portraits.id,
    category: CAT.portraits,
    media: [
      {
        id: "m-d11-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.37.50 AM (2).jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Oil & Acrylic Painting" },
      { label: "Artist", value: "Sudeshna Chakraborty (2023)" },
      { label: "Style", value: "Figurative Realism" },
      { label: "Framing", value: "Framing Available on Enquiry" },
    ],
  },
  {
    id: "d1000001-0012-4000-8000-000000000012",
    name: "Ash-Blue Maa Kali with Hibiscus Garland",
    slug: "ash-blue-maa-kali-hibiscus",
    description:
      "Atmospheric nocturnal painting of Maa Kali adorned with a bright red hibiscus flower garland, crescent moon, and silver filigree nose ring against a twilight Bengal sky.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.devotional.id,
    category: CAT.devotional,
    media: [
      {
        id: "m-d12-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.49 AM (1).jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
      {
        id: "m-d12-2",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.52 AM.jpeg",
        mediaType: "image",
        sortOrder: 1,
      },
    ],
    specifications: [
      { label: "Medium", value: "Acrylic & Mixed Media" },
      { label: "Artist", value: "Sudeshna Chakraborty (2022)" },
      { label: "Style", value: "Bengal Devotional Iconography" },
      { label: "Framing", value: "Available Unframed or Framed" },
    ],
  },
  {
    id: "d1000001-0013-4000-8000-000000000013",
    name: "Devi Beside the Sacred Shiva Lingam",
    slug: "shiva-parvati-devotional-portrait",
    description:
      "Luminous close-up portrait of Maa Parvati / Shakti adorned with crescent moon, sindoor, and third eye, with a sacred Shiva Lingam beside her.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.devotional.id,
    category: CAT.devotional,
    media: [
      {
        id: "m-d13-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.50 AM (1).jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Acrylic & Pastel Composition" },
      { label: "Artist", value: "Sudeshna Chakraborty (2025)" },
      { label: "Style", value: "Devotional Fine Art" },
      { label: "Framing", value: "Available on Enquiry" },
    ],
  },
  {
    id: "d1000001-0014-4000-8000-000000000014",
    name: "Monochrome Devi with Aparajita & Hibiscus",
    slug: "monochrome-devi-aparajita-garland",
    description:
      "Tonal charcoal portrait of Goddess Shakti highlighted in dramatic contrast with vivid blue Aparajita blossoms and crimson hibiscus flowers.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.devotional.id,
    category: CAT.devotional,
    media: [
      {
        id: "m-d14-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.52 AM (1).jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Charcoal Monochrome with Acrylic Colour Accents" },
      { label: "Artist", value: "Sudeshna Chakraborty (2021)" },
      { label: "Style", value: "Selective-Colour Devotional Portrait" },
      { label: "Framing", value: "Ready for Glass Framing" },
    ],
  },
  {
    id: "d1000001-0015-4000-8000-000000000015",
    name: "Golden Olive Meditating Buddha",
    slug: "golden-meditating-buddha-bodhi",
    description:
      "Serene monochromatic painting in antique olive and gold tones capturing Lord Buddha in deep meditation beneath the sacred Bodhi tree.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.devotional.id,
    category: CAT.devotional,
    media: [
      {
        id: "m-d15-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.49 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Monochrome Olive-Gold Acrylics" },
      { label: "Artist", value: "Sudeshna Chakraborty" },
      { label: "Style", value: "Classical Buddhist Temple Sculpture" },
      { label: "Framing", value: "Available Unframed or Framed" },
    ],
  },
  {
    id: "d1000001-0016-4000-8000-000000000016",
    name: "Crown of Thorns — Portrait of Christ",
    slug: "crown-of-thorns-christ-painting",
    description:
      "Powerful expressive oil portrait conveying deep emotion through rich dark highlights and dramatic warm light.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.devotional.id,
    category: CAT.devotional,
    media: [
      {
        id: "m-d16-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.54 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Oil & Expressive Brushwork" },
      { label: "Artist", value: "Sudeshna Chakraborty (2021)" },
      { label: "Style", value: "Sacred Realism" },
      { label: "Framing", value: "Available on Enquiry" },
    ],
  },
  {
    id: "d1000001-0017-4000-8000-000000000017",
    name: "Charcoal Bengali Portrait with Crimson Sindoor",
    slug: "charcoal-bengali-woman-sindoor",
    description:
      "Intricate charcoal and dry-brush figurative portrait of a Bengali woman marked by a bold red sindoor and bindi.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.portraits.id,
    category: CAT.portraits,
    media: [
      {
        id: "m-d17-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.53 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Charcoal & White Highlight on Paper" },
      { label: "Artist", value: "Sudeshna Chakraborty (2021)" },
      { label: "Style", value: "Fine Monochrome Portraiture" },
      { label: "Framing", value: "Glass Mount Suggested" },
    ],
  },
  {
    id: "d1000001-0018-4000-8000-000000000018",
    name: "Portrait in Emerald Green",
    slug: "woman-emerald-green-portrait",
    description:
      "High-saturation colour portrait of a young woman framed by cascading dark curls against vibrant crimson and ochre tones.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.portraits.id,
    category: CAT.portraits,
    media: [
      {
        id: "m-d18-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.37.50 AM (1).jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Oil / Acrylic Colour on Canvas" },
      { label: "Artist", value: "Sudeshna Chakraborty (2023)" },
      { label: "Style", value: "Modern Colour Portraiture" },
      { label: "Framing", value: "Available on Enquiry" },
    ],
  },
  {
    id: "d1000001-0019-4000-8000-000000000019",
    name: "Classical Woman Seated with Hand Fan",
    slug: "classical-seated-woman-pink-saree",
    description:
      "Nostalgic heritage oil study inspired by Raja Ravi Varma realism, showing a graceful woman seated on a carved stone bench beside floral blossoms.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.portraits.id,
    category: CAT.portraits,
    media: [
      {
        id: "m-d19-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.53 AM (1).jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Classical Oil Painting on Canvas" },
      { label: "Artist", value: "Sudeshna Chakraborty" },
      { label: "Style", value: "Indian Academic Heritage Study" },
      { label: "Framing", value: "Antique Gold Frame Suggested" },
    ],
  },
  {
    id: "d1000001-0020-4000-8000-000000000020",
    name: "Quiet Contemplation — Oil Study",
    slug: "girl-resting-arms-oil-study",
    description:
      "Warm chiaroscuro oil portrait study demonstrating soft skin blending and golden directional studio lighting (also available for custom portrait commissions).",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.portraits.id,
    category: CAT.portraits,
    media: [
      {
        id: "m-d20-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.37.50 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Oil Painting on Woven Canvas" },
      { label: "Artist", value: "Sudeshna Chakraborty" },
      { label: "Style", value: "Academic Chiaroscuro Portrait Study" },
      { label: "Commissions", value: "Custom Oil Portraits Available" },
    ],
  },
  {
    id: "d1000001-0021-4000-8000-000000000021",
    name: "Mother & Children — Monochrome Study",
    slug: "monochrome-mother-two-children",
    description:
      "Tender monochrome tonal composition depicting a mother gently embracing two young children in deeply expressive light and shadow.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.portraits.id,
    category: CAT.portraits,
    media: [
      {
        id: "m-d21-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.51 AM (1).jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Charcoal & Graphite Tonal Study" },
      { label: "Artist", value: "Sudeshna Chakraborty" },
      { label: "Style", value: "Realist Figurative Study" },
      { label: "Framing", value: "Available on Enquiry" },
    ],
  },
  {
    id: "d1000001-0022-4000-8000-000000000022",
    name: "Two Pigeons at the Old Window",
    slug: "two-pigeons-window-monochrome",
    description:
      "Textured black-and-sepia monochrome painting capturing two pigeons perched side by side along a weathered old Kolkata window ledge.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.nature.id,
    category: CAT.nature,
    media: [
      {
        id: "m-d22-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.46 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Sepia & Charcoal Contrast Acrylic" },
      { label: "Artist", value: "Sudeshna Chakraborty (2022)" },
      { label: "Style", value: "Urban Heritage & Wildlife Study" },
      { label: "Framing", value: "Available on Enquiry" },
    ],
  },
  {
    id: "d1000001-0023-4000-8000-000000000023",
    name: "Sunflowers in Warm Impasto",
    slug: "golden-sunflowers-impasto-painting",
    description:
      "Rich palette-knife impasto floral painting of blooming golden sunflowers against an earthy terracotta backdrop, framed in dark wood.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.nature.id,
    category: CAT.nature,
    media: [
      {
        id: "m-d23-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.55 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Heavy Texture Impasto Acrylics" },
      { label: "Artist", value: "Sudeshna Chakraborty (2023)" },
      { label: "Style", value: "Post-Impressionist Floral Knife Work" },
      { label: "Framing", value: "Dark Wood Edge Frame Included" },
    ],
  },
  {
    id: "d1000001-0024-4000-8000-000000000024",
    name: "Celestial Temple Sculpture Heritage",
    slug: "khajuraho-temple-sculpture-painting",
    description:
      "Golden sandstone architectural painting capturing timeless Indian temple sculpture carvings bathed in warm evening light.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.nature.id,
    category: CAT.nature,
    media: [
      {
        id: "m-d24-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.54 AM (1).jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
      {
        id: "m-d24-2",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.55 AM (1).jpeg",
        mediaType: "image",
        sortOrder: 1,
      },
    ],
    specifications: [
      { label: "Medium", value: "Ochre & Sienna Oil/Acrylic on Canvas" },
      { label: "Artist", value: "Sudeshna Chakraborty" },
      { label: "Style", value: "Indian Temple Heritage Study" },
      { label: "Framing", value: "Available on Enquiry" },
    ],
  },
  {
    id: "d1000001-0025-4000-8000-000000000025",
    name: "Origin of Life — Monochrome Charcoal Study",
    slug: "womb-monochrome-charcoal-study",
    description:
      "Deeply symbolic conceptual monochrome drawing of an infant cradled in the womb, marked by a solitary crimson lifeline.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.nature.id,
    category: CAT.nature,
    media: [
      {
        id: "m-d25-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.48 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Charcoal & Red Pigment on Fine Paper" },
      { label: "Artist", value: "Sudeshna Chakraborty (2022)" },
      { label: "Style", value: "Conceptual Figurative Art" },
      { label: "Framing", value: "Available Unframed or Matted" },
    ],
  },
  {
    id: "d1000001-0026-4000-8000-000000000026",
    name: "Hand-Painted Silk Pallu — Rasleela Monochrome",
    slug: "hand-painted-silk-pallu-monochrome",
    description:
      "Custom hand-painted silk saree pallu featuring classical ink-line Bengal artwork of Radha and Krishna beneath blossoming kadam foliage and wave motifs.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.folk.id,
    category: CAT.folk,
    media: [
      {
        id: "m-d26-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.41.24 AM (1).jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Wash-Proof Fabric Dye & Gold Outline on Silk" },
      { label: "Artist", value: "Indradhonu Textile Atelier" },
      { label: "Style", value: "Hand-Painted Saree Pallu / Custom Apparel" },
      { label: "Custom", value: "Available for Bespoke Saree Commissions" },
    ],
  },
  {
    id: "d1000001-0027-4000-8000-000000000027",
    name: "Folk Couple in Floral Arch — Bordered Cloth",
    slug: "bengal-folk-couple-fabric-panel",
    description:
      "Vibrant hand-painted Bengal tribal & folk textile panel blending blue and turmeric-yellow profiles inside a floral arch over geometric borders.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.folk.id,
    category: CAT.folk,
    media: [
      {
        id: "m-d27-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.41.23 AM (1).jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Acrylic Fabric Paints on Striped Woven Cotton" },
      { label: "Artist", value: "Indradhonu Textile Atelier" },
      { label: "Style", value: "Jamini Roy Inspired Folk Textile" },
      { label: "Type", value: "Wall Hangings / Saree Anchals" },
    ],
  },
  {
    id: "d1000001-0028-4000-8000-000000000028",
    name: "Sculpted 3D Face & Rose Decorative Bottle",
    slug: "sculpted-face-rose-bottle-art",
    description:
      "One-of-a-kind hand-sculpted decorative art bottle shaped into an abstract floral Goddess profile with bronze highlights, nose ring, crimson rose, and butterfly.",
    basePrice: 0,
    isFeatured: false,
    categoryId: CAT.craft.id,
    category: CAT.craft,
    media: [
      {
        id: "m-d28-1",
        url: "/images/for-sale/WhatsApp Image 2026-11-18 at 11.41.23 AM.jpeg",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "3D M-Seal Clay Relief & Metallic Paint on Glass" },
      { label: "Artist", value: "Indradhonu Craft Atelier" },
      { label: "Style", value: "Sculptural Recycled Bottle Craft" },
      { label: "Type", value: "Shelf & Accent Piece" },
    ],
  },
];

export const FALLBACK_REVIEWS: StoreReview[] = [
  {
    id: "rev-fallback-1",
    customerName: "Ananya Banerjee",
    location: "Gariahat, Kolkata",
    rating: 5,
    text: "Ordered a Kalighat pat painting for our living room. The detail and authenticity is breathtaking. Knowing it directly supports young academy artists makes it extra special.",
    isVerified: true,
    createdAt: "2026-11-15T10:00:00.000Z",
  },
  {
    id: "rev-fallback-2",
    customerName: "Dr. Subhashree Ghosh",
    location: "Salt Lake, Kolkata",
    rating: 5,
    text: "Sudeshna-di's academy nurtures immense discipline and aesthetic maturity in students. The watercolour landscape I purchased is framed in my chamber and receives compliments daily.",
    isVerified: true,
    createdAt: "2026-11-16T12:00:00.000Z",
  },
  {
    id: "rev-fallback-3",
    customerName: "Sourav Mukherjee",
    location: "Jadavpur, Kolkata",
    rating: 5,
    text: "My daughter has been learning fine arts here for 3 years. We also bought the mandala craft bottle. Incredible craftsmanship and true Bengal artistic heritage.",
    isVerified: true,
    createdAt: "2026-11-17T08:00:00.000Z",
  },
];
