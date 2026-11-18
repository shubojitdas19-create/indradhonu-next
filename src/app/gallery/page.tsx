import type { Metadata } from "next";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteHeader } from "@/components/site-header";
import { GalleryPageContent } from "@/components/gallery-page-content";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://indradhonu.com";

export const metadata: Metadata = {
  title: "Student Art Gallery — Studio Showcase & Portfolio in Kolkata",
  description:
    "Explore authentic student artwork, pencil sketches, watercolours, Kalighat pat, and crafts created by learners at Indradhonu Art Academy in Haltu, Kolkata.",
  keywords: [
    "art gallery Kolkata",
    "student art exhibition Kolkata",
    "Kolkata student drawings",
    "Kalighat pat gallery",
    "watercolour paintings gallery Kolkata",
    "Indradhonu student art portfolio",
    "child art gallery Kolkata",
  ],
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Student Art Gallery | Indradhonu Art Academy",
    description:
      "A celebration of colour, careful observation, and craftsmanship from children and adult learners at our Haltu atelier.",
    url: "/gallery",
    images: [
      {
        url: "/images/student-gallery-bengal.png",
        width: 1200,
        height: 630,
        alt: "Student Gallery - Indradhonu Art Academy, Kolkata",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Student Art Gallery | Indradhonu Art Academy",
    description: "Authentic student artwork from Indradhonu Art Academy, Kolkata.",
    images: ["/images/student-gallery-bengal.png"],
  },
};

export default function GalleryPage() {
  const breadcrumbsJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Student Gallery",
        item: `${SITE_URL}/gallery`,
      },
    ],
  };

  const galleryJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Indradhonu Art Academy Student Gallery",
    description: "Curated fine arts and crafts portfolio created by students under mentorship at Indradhonu Art Academy, Haltu, Kolkata.",
    url: `${SITE_URL}/gallery`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }}
      />
      <SiteHeader />
      <main className="flex-1 pb-24 md:pb-0">
        <GalleryPageContent />
      </main>
      <MobileActionBar />
    </>
  );
}
