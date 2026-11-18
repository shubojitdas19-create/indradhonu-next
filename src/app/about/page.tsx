import type { Metadata } from "next";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteHeader } from "@/components/site-header";
import { AcademyAboutPage } from "@/components/academy-about-page";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://indradhonu.com";

export const metadata: Metadata = {
  title: "Our Story & Philosophy — Two Decades of Fine Art Education in Kolkata",
  description:
    "Founded in 2002 by Sudeshna Chakraborty, Indradhonu Art Academy nurtures young and adult artists in Kolkata through foundational training, Bengal folk traditions, and board examinations.",
  keywords: [
    "about Indradhonu Art Academy",
    "Sudeshna Chakraborty artist Kolkata",
    "art school history Haltu",
    "fine art education philosophy Kolkata",
    "Calcutta Talent Search School partner",
    "art academy Haltu Kolkata 700078",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Indradhonu Art Academy — Estd. 2002 in Kolkata",
    description:
      "Two decades of guided art mentorship under eminent artist Sudeshna Chakraborty. Learn about our philosophy, Haltu studio, and student impact.",
    url: "/about",
    images: [
      {
        url: "/images/hero-studio.png",
        width: 1200,
        height: 630,
        alt: "Inside Indradhonu Art Academy Studio, Haltu, Kolkata",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Story | Indradhonu Art Academy",
    description: "Two decades of art mentorship in Kolkata under Principal Sudeshna Chakraborty.",
    images: ["/images/hero-studio.png"],
  },
};

export default function AboutPage() {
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
        name: "About Indradhonu",
        item: `${SITE_URL}/about`,
      },
    ],
  };

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Indradhonu Art Academy",
    description: "The founding heritage, educational philosophy, and pedagogical journey of Indradhonu Art Academy in Kolkata since 2002.",
    url: `${SITE_URL}/about`,
    mainEntity: {
      "@type": "EducationalOrganization",
      name: "Indradhonu Art Academy",
      founder: {
        "@type": "Person",
        name: "Sudeshna Chakraborty",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <SiteHeader />
      <main className="flex-1 pb-24 md:pb-0">
        <AcademyAboutPage />
      </main>
      <MobileActionBar />
    </>
  );
}
