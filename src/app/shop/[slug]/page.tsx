import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { getStoreProductBySlug, getStoreProducts, getStoreReviews } from "@/lib/api/client";
import { ArtworkProductClient } from "./artwork-product-client";

export const instant = false;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://indradhonu.com";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getStoreProductBySlug(slug);

  if (!product) {
    return {
      title: "Artwork Not Found",
      description: "The requested student artwork could not be found.",
    };
  }

  const artist =
    product.specifications?.find((s) => s.label.toLowerCase() === "artist")?.value ||
    "Indradhonu Student";

  const coverUrl = product.media?.[0]?.url
    ? product.media[0].url.startsWith("http")
      ? product.media[0].url
      : `${SITE_URL}${product.media[0].url}`
    : `${SITE_URL}/images/art-kalighat.png`;

  return {
    title: `${product.name} — Art by ${artist}`,
    description:
      product.description ||
      `Original ${product.category?.name || "student artwork"} created by ${artist} at Indradhonu Art Academy, Haltu, Kolkata. Available with Certificate of Authenticity.`,
    alternates: {
      canonical: `/shop/${slug}`,
    },
    openGraph: {
      type: "article",
      url: `/shop/${slug}`,
      siteName: "Indradhonu Art Academy",
      title: `${product.name} — Student Artwork | Indradhonu Art Academy`,
      description: `Original painting: ${product.name} by ${artist}. Certified provenance from Indradhonu Art Academy, Kolkata.`,
      images: [
        {
          url: coverUrl,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Indradhonu Art Academy`,
      description: `Original artwork by ${artist} (${product.category?.name || "Fine Arts"}).`,
      images: [coverUrl],
    },
  };
}

export default async function ArtworkProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getStoreProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Fetch related artworks from the same category
  const categorySlug = product.category?.slug || undefined;
  const [allRelated, allReviews] = await Promise.all([
    getStoreProducts(categorySlug),
    getStoreReviews(),
  ]);

  const relatedProducts = allRelated.filter((p) => p.id !== product.id);

  const artist =
    product.specifications?.find((s) => s.label.toLowerCase() === "artist")?.value ||
    "Indradhonu Student";

  const coverUrl = product.media?.[0]?.url
    ? product.media[0].url.startsWith("http")
      ? product.media[0].url
      : `${SITE_URL}${product.media[0].url}`
    : `${SITE_URL}/images/art-kalighat.png`;

  // Schema.org Product & Breadcrumb JSON-LD
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [coverUrl],
    description: product.description || `Original student artwork: ${product.name} by ${artist}`,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: "Indradhonu Student Atelier",
    },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/shop/${slug}`,
      priceCurrency: "INR",
      price: Number(product.basePrice),
      priceValidUntil: "2027-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "EducationalOrganization",
        name: "Indradhonu Art Academy",
      },
    },
  };

  const breadcrumbJsonLd = {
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
        name: "Student Shop",
        item: `${SITE_URL}/shop`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.category?.name || "Artwork",
        item: `${SITE_URL}/shop?category=${product.category?.slug || "all"}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.name,
        item: `${SITE_URL}/shop/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SiteHeader />
      <main className="flex-1 pb-24 md:pb-0">
        <ArtworkProductClient
          product={product}
          relatedProducts={relatedProducts}
          initialReviews={allReviews}
        />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
