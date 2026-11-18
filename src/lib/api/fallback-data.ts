import { Product, StoreCategory, StoreReview } from "./client";

export const FALLBACK_CATEGORIES: StoreCategory[] = [
  { id: "kalighat-pat", name: "Kalighat Pat & Folk Art", slug: "kalighat-pat" },
  { id: "water-colour", name: "Water Colour Paintings", slug: "water-colour" },
  { id: "oil-acrylic", name: "Oil & Acrylic Paintings", slug: "oil-acrylic" },
  { id: "crafts-bottle-art", name: "Bottle Art & Crafts", slug: "crafts-bottle-art" },
  { id: "pencil-sketches", name: "Pencil & Charcoal Sketches", slug: "pencil-sketches" },
];

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: "a5e48acc-d199-41b9-a36d-938826628fb2",
    name: "Goddess with Lotus (Kalighat Pat)",
    slug: "goddess-with-lotus-kalighat-pat",
    description:
      "Traditional Kalighat pat style painting depicting classical Bengali folk motifs on handmade paper, created with natural stone pigments and black ink outline.",
    basePrice: 1800,
    isFeatured: true,
    categoryId: "kalighat-pat",
    category: {
      id: "kalighat-pat",
      name: "Kalighat Pat & Folk Art",
      slug: "kalighat-pat",
    },
    media: [
      {
        id: "m1",
        url: "/images/art-kalighat.png",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Natural Pigments on Handmade Paper" },
      { label: "Artist", value: "Riya Mondal (Senior Batch)" },
      { label: "Dimensions", value: "12 x 16 inches" },
      { label: "Framing", value: "Unframed with Mount Board" },
    ],
  },
  {
    id: "589a9513-f7a2-49ab-b303-fbf922e0a6ba",
    name: "Bengal River at Dusk",
    slug: "bengal-river-at-dusk",
    description:
      "Serene watercolour landscape capturing a wooden country boat moored along the Hooghly river during the golden hour.",
    basePrice: 2200,
    isFeatured: true,
    categoryId: "water-colour",
    category: {
      id: "water-colour",
      name: "Water Colour Paintings",
      slug: "water-colour",
    },
    media: [
      {
        id: "m2",
        url: "/images/art-watercolour.png",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Artist-grade Watercolour on 300gsm Cold-pressed Sheet" },
      { label: "Artist", value: "Aniket Sen (Intermediate)" },
      { label: "Dimensions", value: "14 x 18 inches" },
      { label: "Framing", value: "Teakwood Frame Included" },
    ],
  },
  {
    id: "461a8b2e-dd34-4340-b10a-617ad6431e1d",
    name: "Hand-painted Mandala Glass Bottle Art",
    slug: "hand-painted-mandala-glass-bottle-art",
    description:
      "Upcycled amber glass bottle transformed with intricate 3D dot mandala patterns and weatherproof varnished lacquer.",
    basePrice: 950,
    isFeatured: true,
    categoryId: "crafts-bottle-art",
    category: {
      id: "crafts-bottle-art",
      name: "Bottle Art & Crafts",
      slug: "crafts-bottle-art",
    },
    media: [
      {
        id: "m3",
        url: "/images/bottle-art.png",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Acrylic & 3D Outliner on Glass" },
      { label: "Artist", value: "Sneha Das (Junior Craft Wing)" },
      { label: "Height", value: "11 inches" },
      { label: "Finish", value: "Gloss Weatherproof Varnish" },
    ],
  },
  {
    id: "687bcca6-37b7-4e54-abec-52e1e739c03a",
    name: "Old Kolkata Tramway (Pencil Sketch)",
    slug: "old-kolkata-tramway-pencil-sketch",
    description:
      "Tonal graphite study exploring the architectural nostalgia and morning bustle of College Street trams.",
    basePrice: 1400,
    isFeatured: true,
    categoryId: "pencil-sketches",
    category: {
      id: "pencil-sketches",
      name: "Pencil & Charcoal Sketches",
      slug: "pencil-sketches",
    },
    media: [
      {
        id: "m4",
        url: "/images/pencil-sketch.png",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Staedtler Graphite (2B-8B) on Cartridge Paper" },
      { label: "Artist", value: "Debojit Roy (Diploma 2nd Year)" },
      { label: "Dimensions", value: "11 x 14 inches" },
      { label: "Framing", value: "Glass Framed with Ivory Mat" },
    ],
  },
  {
    id: "b12a01ce-27f1-4db4-b816-17e922c00a01",
    name: "Hibiscus Branch Botanical Study",
    slug: "hibiscus-branch-botanical-study",
    description:
      "Delicate botanical study in artist-grade gouache capturing vibrant scarlet hibiscus blossoms on handmade grain paper.",
    basePrice: 1250,
    isFeatured: true,
    categoryId: "water-colour",
    category: {
      id: "water-colour",
      name: "Water Colour Paintings",
      slug: "water-colour",
    },
    media: [
      {
        id: "m5",
        url: "/images/student-shop-botanical.png",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Winsor & Newton Gouache on 300gsm Sheet" },
      { label: "Artist", value: "Diya Chatterjee (3rd Year Diploma)" },
      { label: "Dimensions", value: "10 x 14 inches" },
      { label: "Framing", value: "Mount board with pine wood border" },
    ],
  },
  {
    id: "b12a01ce-27f1-4db4-b816-17e922c00a02",
    name: "The Folk Bird Among Vines",
    slug: "the-folk-bird-among-vines",
    description:
      "Traditional Bengal folk motif painting depicting a singing bird nestled in ornamental floral creepers, rooted in rural Bengal narrative art.",
    basePrice: 1600,
    isFeatured: true,
    categoryId: "kalighat-pat",
    category: {
      id: "kalighat-pat",
      name: "Kalighat Pat & Folk Art",
      slug: "kalighat-pat",
    },
    media: [
      {
        id: "m6",
        url: "/images/student-shop-folk.png",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Natural Stone Pigment & Ink Outline" },
      { label: "Artist", value: "Ritwik Sen (Senior Batch)" },
      { label: "Dimensions", value: "14 x 18 inches" },
      { label: "Framing", value: "Traditional Teakwood Frame" },
    ],
  },
  {
    id: "b12a01ce-27f1-4db4-b816-17e922c00a03",
    name: "Lotus Pond in Morning Mist",
    slug: "lotus-pond-in-morning-mist",
    description:
      "Impressionistic watercolour rendering of tranquil pink lotus blooms opening across a serene Bengal village pond at sunrise.",
    basePrice: 2100,
    isFeatured: true,
    categoryId: "water-colour",
    category: {
      id: "water-colour",
      name: "Water Colour Paintings",
      slug: "water-colour",
    },
    media: [
      {
        id: "m7",
        url: "/images/student-shop-lotus.png",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Wet-on-wet Watercolor on Arches Paper" },
      { label: "Artist", value: "Sohini Roy (Diploma 4th Year)" },
      { label: "Dimensions", value: "16 x 20 inches" },
      { label: "Framing", value: "Non-reflective Glass Frame" },
    ],
  },
  {
    id: "b12a01ce-27f1-4db4-b816-17e922c00a04",
    name: "North Kolkata Tea Stall Study",
    slug: "north-kolkata-tea-stall-study",
    description:
      "Evocative graphite and charcoal study of a heritage Kolkata roadside tea kettle, earthen bhar cups, and neighborhood morning atmosphere.",
    basePrice: 1350,
    isFeatured: true,
    categoryId: "pencil-sketches",
    category: {
      id: "pencil-sketches",
      name: "Pencil & Charcoal Sketches",
      slug: "pencil-sketches",
    },
    media: [
      {
        id: "m8",
        url: "/images/student-shop-sketch.png",
        mediaType: "image",
        sortOrder: 0,
      },
    ],
    specifications: [
      { label: "Medium", value: "Graphite & Charcoal Powder on Cartridge" },
      { label: "Artist", value: "Ayan Das (Intermediate Sketching)" },
      { label: "Dimensions", value: "12 x 15 inches" },
      { label: "Framing", value: "Black Matt Wood Frame" },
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
