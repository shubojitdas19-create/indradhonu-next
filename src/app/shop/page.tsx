import { Suspense } from "react";
import type { Metadata } from "next";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StudentShopSection } from "@/components/student-shop-section";
import { getStoreCategories, getStoreProducts } from "@/lib/api/client";

export const instant = false;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://indradhanu.in";

export const metadata: Metadata = {
  title: "Original Art & Craft Shop — Paintings, Kalighat Pat & 3D Bottles",
  description:
    "Explore original devotional paintings, realistic portraits, landscapes, Kalighat pat, hand-painted cotton totes, silk sarees, and 3D relief bottle art from Indradhonu Art Academy, Kolkata. Ask price on WhatsApp.",
  keywords: [
    "buy paintings Kolkata",
    "original devotional painting Maa Kali",
    "Kalighat pat painting for sale",
    "3D relief bottle art Kolkata",
    "hand painted saree pallu Kolkata",
    "hand painted elephant tote bag",
    "Indradhonu Art Shop",
    "Sudeshna Chakraborty paintings",
  ],
  alternates: {
    canonical: "/shop",
  },
  openGraph: {
    title: "Original Art & Craft Shop | Indradhonu Art Academy",
    description:
      "Original canvas paintings, Kalighat pat, painted textiles, and handcrafted 3D relief bottle decor from our Haltu studio in Kolkata.",
    url: "/shop",
    images: [
      {
        url: encodeURI("/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.50 AM.jpeg"),
        width: 1144,
        height: 1448,
        alt: "Original Silver & Cobalt Maa Kali Painting - Indradhonu Art Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Original Art & Craft Shop | Indradhonu Art Academy",
    description: "Acquire original handmade paintings, folk art, and crafts from Kolkata. Ask price directly on WhatsApp.",
    images: [encodeURI("/images/for-sale/WhatsApp Image 2026-11-18 at 11.33.50 AM.jpeg")],
  },
};

async function ShopCatalogContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([
    getStoreProducts(undefined, 60),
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
        name: "Art & Craft Shop",
        item: `${SITE_URL}/shop`,
      },
    ],
  };

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Original Art & Craft Collection — Indradhonu Art Academy",
    description: "Original paintings, Kalighat pat, textiles, and sculpted bottle art available for price enquiry on WhatsApp.",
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
      <StudentShopSection
        fullPage
        initialProducts={products}
        initialCategories={categories}
        initialCategory={params.category || "all"}
      />
    </>
  );
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pb-24 md:pb-0">
        <Suspense
          fallback={
            <div className="bg-foreground py-20 text-center text-background/70">
              Loading Indradhonu Art Collection...
            </div>
          }
        >
          <ShopCatalogContent searchParams={searchParams} />
        </Suspense>
      </main>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
