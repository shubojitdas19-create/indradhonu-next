export const courseCatalog = [
  {
    id: "sketch",
    en: "Pencil Sketch",
    bn: "পেন্সিল স্কেচ",
    category: "DRAWING · আঁকা",
    image: "/images/pencil-sketch.png",
    imageAlt: "A pencil sketch of Howrah Bridge in a drawing book, with pencils on the desk",
    summary: "Start with the simple line. Explore how careful observation, shape and shading bring a drawing to life.",
    highlights: ["Observation", "Line & form"],
    topics: ["Looking closely at shape and proportion", "Building lines and forms with pencil", "Exploring light, shade and texture"],
    offerings: [{ id: "pencil-sketch", en: "Pencil Sketch", bn: "পেন্সিল স্কেচ" }],
    accent: "bg-primary",
  },
  {
    id: "watercolour",
    en: "Water Colour",
    bn: "জলরং",
    category: "PAINTING · রং",
    image: "/images/art-watercolour.png",
    imageAlt: "A watercolour painting of a boat on a Bengal river, displayed in an art studio",
    summary: "Discover the transparent, flowing character of watercolour and let colour take shape on paper.",
    highlights: ["Colour mixing", "Wash & layer"],
    topics: ["Mixing colours and making washes", "Layering transparent colour", "Painting simple scenes and subjects"],
    offerings: [{ id: "water-colour", en: "Water Colour", bn: "জলরং" }],
    accent: "bg-secondary",
  },
  {
    id: "painting",
    en: "Painting with Colour",
    bn: "রঙে রঙে ছবি",
    category: "CORE COURSES · মূল কোর্স",
    image: "/images/painting-mediums.png",
    imageAlt: "Student paintings exploring oil pastel, oil paint and acrylic techniques in a studio",
    summary: "Try different painting materials, compare their character and find new ways to build colour and texture.",
    highlights: ["Oil Pastel", "Oil Painting", "Acrylic"],
    topics: ["Oil Pastel", "Oil Painting", "Acrylic Painting"],
    offerings: [
      { id: "oil-pastel", en: "Oil Pastel", bn: "অয়েল প্যাস্টেল" },
      { id: "oil-painting", en: "Oil Painting", bn: "তৈলচিত্র" },
      { id: "acrylic-painting", en: "Acrylic Painting", bn: "অ্যাক্রিলিক পেইন্টিং" },
    ],
    accent: "bg-primary",
  },
  {
    id: "special-art",
    en: "Special Art & Craft",
    bn: "বিশেষ শিল্প ও কারুশিল্প",
    category: "SPECIAL COURSES · বিশেষ কোর্স",
    image: "/images/special-art-courses.png",
    imageAlt: "Hand-painted fabric, a colourful 3D relief and a decorated bottle made in an art workshop",
    summary: "Take your ideas beyond paper with hands-on projects across fabric, relief painting and decorated objects.",
    highlights: ["Fabric", "3D Relief", "Bottle Art"],
    topics: ["Fabric Painting", "3D Relief Painting", "Bottle Art & Craft"],
    offerings: [
      { id: "fabric-painting", en: "Fabric Painting", bn: "ফ্যাব্রিক পেইন্টিং" },
      { id: "3d-relief", en: "3D Relief Painting", bn: "থ্রিডি রিলিফ পেইন্টিং" },
      { id: "bottle-art", en: "Bottle Art & Craft", bn: "বোতল আর্ট ও ক্রাফট" },
    ],
    accent: "bg-secondary",
  },
] as const;

export type CourseGroup = (typeof courseCatalog)[number];
export type CourseOffering = { id: string; en: string; bn: string };

export const courseOfferings: CourseOffering[] = courseCatalog.reduce((offerings, group) => {
  offerings.push(...group.offerings);
  return offerings;
}, [] as CourseOffering[]);
