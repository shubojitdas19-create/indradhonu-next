import type { Metadata } from "next";
import { FacultyPageContent } from "@/components/faculty-page-content";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://indradhonu.com";

export const metadata: Metadata = {
  title: "Faculty & Mentors — Master Fine Arts Educators in Kolkata",
  description:
    "Meet Principal Sudeshna Chakraborty and the dedicated fine arts faculty mentors at Indradhonu Art Academy in Haltu, Kolkata. Specialists in watercolour, sketch, Kalighat pat, acrylics, and crafts.",
  keywords: [
    "art teachers Kolkata",
    "Sudeshna Chakraborty art teacher",
    "drawing teacher Haltu",
    "painting mentor Kolkata",
    "Kalighat pat instructors",
    "fine art faculty Kolkata",
  ],
  alternates: {
    canonical: "/faculty",
  },
  openGraph: {
    title: "Faculty Mentors | Indradhonu Art Academy",
    description:
      "Expert fine art educators guiding small-batch classes in Kolkata across traditional and contemporary art mediums.",
    url: "/faculty",
    images: [
      {
        url: "/images/cultural-art-workshop.png",
        width: 1200,
        height: 630,
        alt: "Fine Art Mentors at Indradhonu Art Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Faculty | Indradhonu Art Academy",
    description: "Meet the experienced fine arts educators of Indradhonu Art Academy, Kolkata.",
    images: ["/images/cultural-art-workshop.png"],
  },
};

export default function FacultyPage() {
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
        name: "Faculty & Mentors",
        item: `${SITE_URL}/faculty`,
      },
    ],
  };

  const facultyJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: "Faculty & Mentors of Indradhonu Art Academy",
    description: "Master educators and fine arts teachers leading classical, folk, and contemporary art instruction at Indradhonu.",
    url: `${SITE_URL}/faculty`,
    mainEntity: {
      "@type": "Person",
      name: "Sudeshna Chakraborty",
      jobTitle: "Principal & Founder",
      worksFor: {
        "@type": "EducationalOrganization",
        name: "Indradhonu Art Academy",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(facultyJsonLd) }}
      />
      <SiteHeader />
      <main className="flex-1">
        <FacultyPageContent />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
