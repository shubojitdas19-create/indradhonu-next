export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://indradhanu.in";

export const site = {
  name: "Indradhonu Art Academy",
  nameBn: "ইন্দ্রধনু আর্ট অ্যাকাডেমি",
  url: SITE_URL,
  principal: "Sudeshna Chakraborty",
  phoneDisplay: "+91 96741 95051",
  phoneHref: "tel:+919674195051",
  whatsappHref:
    "https://wa.me/919674195051?text=" +
    encodeURIComponent("Hello! I would like to know about admission at Indradhonu Art Academy."),
  facebook: "https://www.facebook.com/share/1JVppRjrAr/",
  addressShort: "Haltu, Kolkata 700078",
  address:
    "8, South Purbachal Road, near Ramlal Bazar, Amra Sabai Club, Haltu, Kolkata 700078",
  since: 2002,
} as const;

export function buildArtworkWhatsAppHref(
  artworkName: string,
  slug: string,
  artist?: string,
  medium?: string
) {
  const details = [
    `Hello Indradhonu Art Academy, I would like to know the price and availability of this artwork:`,
    ``,
    `*Artwork:* ${artworkName}`,
    artist ? `*Artist:* ${artist}` : null,
    medium ? `*Medium:* ${medium}` : null,
    `*Link:* ${SITE_URL}/shop/${slug}`,
  ]
    .filter(Boolean)
    .join("\n");

  const phoneDigits = site.phoneHref.replace("tel:", "").replace(/\D/g, "");
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(details)}`;
}

export const navLinks = [
  { href: "/#courses", label: "Courses", bn: "কোর্স" },
  { href: "/#admissions", label: "Admissions", bn: "ভর্তি" },
  { href: "/gallery", label: "Gallery", bn: "গ্যালারি" },
  { href: "/faculty", label: "Faculty", bn: "শিক্ষক" },
  { href: "/about", label: "About", bn: "আমাদের কথা" },
] as const;

export const courses = [
  { en: "Pencil Sketch", bn: "পেন্সিল স্কেচ" },
  { en: "Water Colour", bn: "জলরং" },
  { en: "Oil Pastel", bn: "অয়েল প্যাস্টেল" },
  { en: "Oil Painting", bn: "তৈলচিত্র" },
  { en: "Acrylic Painting", bn: "অ্যাক্রিলিক" },
  { en: "Fabric Painting", bn: "ফ্যাব্রিক পেইন্টিং" },
  { en: "3D Relief Painting", bn: "রিলিফ চিত্র" },
  { en: "Bottle Art & Craft", bn: "বোতল শিল্প" },
] as const;
