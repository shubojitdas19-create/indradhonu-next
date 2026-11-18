import type { Metadata } from "next";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteHeader } from "@/components/site-header";
import { StudentShopSection } from "@/components/student-shop-section";
import { getStoreCategories, getStoreProducts } from "@/lib/api/client";

export const instant = false;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://indradhonu.com";

export const metadata: Metadata = {
  title: "Student Art Shop — Original Paintings & Crafts in Kolkata",
  description:
    "Acquire original student paintings, Kalighat pat, watercolours, sketches, and bottle art authenticated by Indradhonu Art Academy, Kolkata. 100% of proceeds fund student scholarship grants.",
  keywords: [
    "buy student art Kolkata",
    "buy paintings Kolkata",
    "Kalighat pat painting for sale",
    "original watercolour paintings Kolkata",
    "student art gallery shop",
    "affordable artwork Kolkata",
    "handmade Bengal paintings",
    "Indradhonu Art Shop",
  ],
  alternates: {
    canonical: "/shop",
  },
  openGraph: {
    title: "Student Art Shop | Indradhonu Art Academy",
    description:
      "Original student masterpieces: Kalighat pat, watercolours, oil paintings, and crafts directly from our Haltu studio in Kolkata.",
    url: "/shop",
    images: [
      {
        url: "/images/art-kalighat.png",
        width: 1200,
        height: 630,
        alt: "Original Student Artwork Collection - Indradhonu Art Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Student Art Shop | Indradhonu Art Academy",
    description: "Purchase original authenticated student art directly from Kolkata's premier fine arts academy.",
    images: ["/images/art-kalighat.png"],
  },
};

export default async function ShopPage() {
  const [products, categories] = await Promise.all([
    getStoreProducts(),
    getStoreCategories(),
  ]);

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
        name: "Student Art Shop",
        item: `${SITE_URL}/shop`,
      },
    ],
  };

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Student Art Collection — Indradhonu Art Academy",
    description: "Authenticated student paintings and handcrafted artworks supporting art education scholarships.",
    url: `${SITE_URL}/shop`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((product, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/shop/${product.slug}`,
        name: product.name,
      })),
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <SiteHeader />
      <main className="flex-1 pb-24 md:pb-0">
        <StudentShopSection fullPage initialProducts={products} initialCategories={categories} />
      </main>
      <MobileActionBar />
    </>
  );
}
