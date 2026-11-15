export const studentGalleryWorks = [
  {
    id: "river-light",
    title: "River Light",
    studentName: "Mrittika Dutta",
    category: "painting",
    medium: "Watercolour",
    image: "/images/student-gallery-river.png",
    imageAlt: "Student-style watercolour of a Bengal river and boats at dusk",
  },
  {
    id: "folk-garden",
    title: "Folk Garden",
    studentName: "Ritwik Sen",
    category: "painting",
    medium: "Folk-inspired painting",
    image: "/images/student-gallery-folk.png",
    imageAlt: "Colorful folk-inspired painting of a bird among flowers",
  },
  {
    id: "still-life-study",
    title: "Still-life Study",
    studentName: "Aheli Basu",
    category: "drawing",
    medium: "Graphite sketch",
    image: "/images/student-gallery-sketch.png",
    imageAlt: "Graphite still-life sketch of a terracotta pot and guavas",
  },
  {
    id: "painted-bottle",
    title: "Garden Bottle",
    studentName: "Soham Paul",
    category: "mixed-media",
    medium: "Bottle art",
    image: "/images/student-gallery-bottle.png",
    imageAlt: "Hand-painted decorative bottle with flowers and leaves",
  },
  {
    id: "marigold-study",
    title: "Marigold Study",
    studentName: "Diya Chatterjee",
    category: "painting",
    medium: "Watercolour still life",
    image: "/images/student-gallery-floral.png",
    imageAlt: "Student watercolor of marigold and hibiscus flowers in a terracotta vase",
  },
  {
    id: "morning-lake",
    title: "Morning on the Lake",
    studentName: "Arjun Saha",
    category: "painting",
    medium: "Watercolour",
    image: "/images/student-gallery-lake.png",
    imageAlt: "Watercolor painting of a boat on a quiet misty lake",
  },
  {
    id: "lotus-crane",
    title: "Lotus and Crane",
    studentName: "Rhea Mukherjee",
    category: "painting",
    medium: "Bengal folk art",
    image: "/images/student-gallery-bengal.png",
    imageAlt: "Folk-art painting of a white crane among lotus flowers",
  },
  {
    id: "flower-market",
    title: "Flower Market",
    studentName: "Ayan Das",
    category: "drawing",
    medium: "Graphite and wash",
    image: "/images/student-gallery-market.png",
    imageAlt: "Pencil sketch of a Kolkata flower market",
  },
] as const;

export type StudentGalleryWork = (typeof studentGalleryWorks)[number];
export type StudentGalleryCategory = StudentGalleryWork["category"];

export const studentShopProducts = [
  {
    id: "river-at-dusk",
    title: "River at Dusk",
    medium: "Watercolour on paper",
    description: "A quiet river scene in warm evening light.",
    image: "/images/student-shop-river.png",
    imageAlt: "Watercolour artwork of a boat on a Bengal river at sunset",
    demoPrice: 850,
  },
  {
    id: "folk-bird",
    title: "The Folk Bird",
    medium: "Folk-inspired painting",
    description: "A bright bird surrounded by hand-painted vines.",
    image: "/images/student-shop-folk.png",
    imageAlt: "Colorful folk-inspired bird and flowering-vine artwork",
    demoPrice: 1200,
  },
  {
    id: "hibiscus-branch",
    title: "Hibiscus Branch",
    medium: "Gouache on paper",
    description: "Warm blooms and leaves in a botanical study.",
    image: "/images/student-shop-botanical.png",
    imageAlt: "Gouache painting of a hibiscus branch on textured paper",
    demoPrice: 950,
  },
  {
    id: "tea-stall-study",
    title: "Tea Stall Study",
    medium: "Graphite sketch",
    description: "A pencil study inspired by a Kolkata street scene.",
    image: "/images/student-shop-sketch.png",
    imageAlt: "Graphite sketch of a Kolkata tea stall and bicycle",
    demoPrice: 650,
  },
  {
    id: "lotus-morning",
    title: "Lotus Morning",
    medium: "Watercolour on paper",
    description: "Soft pink lotuses on a still morning pond.",
    image: "/images/student-shop-lotus.png",
    imageAlt: "Watercolor painting of pink lotus blossoms on a calm pond",
    demoPrice: 1050,
  },
  {
    id: "kingfisher-branch",
    title: "Kingfisher Branch",
    medium: "Bengal folk art",
    description: "A bright kingfisher on a flowering branch.",
    image: "/images/student-shop-crane.png",
    imageAlt: "Folk-art painting of a blue kingfisher on a flowering branch",
    demoPrice: 1100,
  },
] as const;

export type StudentShopProduct = (typeof studentShopProducts)[number];

export function formatDemoPrice(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
