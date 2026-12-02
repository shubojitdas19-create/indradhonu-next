import type { Metadata } from "next";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { GalleryPageContent } from "@/components/gallery-page-content";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://indradhanu.in";

export const metadata: Metadata = {
  title: "Student Art Gallery — Studio Showcase & Portfolio in Kolkata",
  description:
    "Explore 27 authentic student artworks, pencil sketches, oil pastels, folk art, and studio watercolours from Indradhonu Art Academy in Haltu, Kolkata.",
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
        url: encodeURI("/images/gallery/WhatsApp Image 2026-11-18 at 11.26.18 AM.jpeg"),
        width: 1280,
        height: 1039,
        alt: "Student Gallery - Indradhonu Art Academy, Kolkata",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Student Art Gallery | Indradhonu Art Academy",
    description: "Authentic student artwork and studio watercolours from Indradhonu Art Academy, Kolkata.",
    images: [encodeURI("/images/gallery/WhatsApp Image 2026-11-18 at 11.26.18 AM.jpeg")],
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
    name: "Indradhonu Art Academy Student & Studio Gallery",
    description: "Curated showcase of student artworks and watercolour masterworks created at Indradhonu Art Academy, Haltu, Kolkata.",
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
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
