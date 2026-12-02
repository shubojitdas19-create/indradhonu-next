import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { getStoreProductBySlug, getStoreProducts, getStoreReviews } from "@/lib/api/client";
import { ArtworkProductClient } from "./artwork-product-client";

export const instant = false;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://indradhanu.in";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function toAbsoluteUrl(rawUrl: string) {
  if (rawUrl.startsWith("http")) return encodeURI(rawUrl);
  return `${SITE_URL}${encodeURI(rawUrl)}`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getStoreProductBySlug(slug);

  if (!product) {
    return {
      title: "Artwork Not Found",
      description: "The requested original artwork could not be found.",
    };
  }

  const artist =
    product.specifications?.find((s) => s.label.toLowerCase() === "artist")?.value ||
    "Indradhonu Atelier";

  const coverUrl = toAbsoluteUrl(product.media?.[0]?.url || "/images/art-kalighat.png");

  return {
    title: `${product.name} — Original Art by ${artist}`,
    description:
      product.description ||
      `Original ${product.category?.name || "artwork"} by ${artist} at Indradhonu Art Academy, Haltu, Kolkata. Enquire on WhatsApp for pricing and framing options.`,
    alternates: {
      canonical: `/shop/${slug}`,
    },
    openGraph: {
      type: "article",
      url: `/shop/${slug}`,
      siteName: "Indradhonu Art Academy",
      title: `${product.name} — ${artist} | Indradhonu Art Academy`,
      description: `Original ${product.category?.name || "artwork"} from Indradhonu Art Academy, Kolkata. Ask price and availability directly on WhatsApp.`,
      images: [
        {
          url: coverUrl,
          width: 1000,
          height: 1200,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Indradhonu Art Academy`,
      description: `Original artwork by ${artist} (${product.category?.name || "Fine Arts"}). Ask price on WhatsApp.`,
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

  const categorySlug = product.category?.slug || undefined;
  const [allRelated, allReviews] = await Promise.all([
    getStoreProducts(categorySlug, 60),
    getStoreReviews(),
  ]);

  const relatedProducts = allRelated.filter((p) => p.id !== product.id);

  const artist =
    product.specifications?.find((s) => s.label.toLowerCase() === "artist")?.value ||
    "Indradhonu Atelier";
  const medium =
    product.specifications?.find((s) => s.label.toLowerCase() === "medium")?.value ||
    product.category?.name ||
    "Fine Arts";

  const coverUrl = toAbsoluteUrl(product.media?.[0]?.url || "/images/art-kalighat.png");

  // Schema.org VisualArtwork JSON-LD (no price listed; enquiry-based acquisition)
  const artworkJsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: product.name,
    image: (product.media && product.media.length > 0 ? product.media : [{ url: coverUrl }]).map((m) =>
      toAbsoluteUrl(m.url)
    ),
    description: product.description || `Original artwork: ${product.name} by ${artist}`,
    artform: product.category?.name || "Original Painting & Craft",
    artMedium: medium,
    url: `${SITE_URL}/shop/${slug}`,
    creator: {
      "@type": "Person",
      name: artist,
    },
    provider: {
      "@type": "EducationalOrganization",
      name: "Indradhonu Art Academy",
      url: SITE_URL,
      telephone: "+919674195051",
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
        name: "Art & Craft Shop",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(artworkJsonLd) }}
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
