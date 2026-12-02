import type { MetadataRoute } from "next";
import { getStoreProducts } from "@/lib/api/client";
import { studentGalleryWorks } from "@/lib/student-artwork";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://indradhanu.in";

function encodeAbsolute(path: string) {
  if (path.startsWith("http")) return encodeURI(path);
  return `${BASE_URL}${encodeURI(path)}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getStoreProducts(undefined, 60);

  const productUrls: MetadataRoute.Sitemap = products.map((product) => {
    const images =
      product.media && product.media.length > 0
        ? product.media.map((m) => encodeAbsolute(m.url))
        : [`${BASE_URL}/images/art-kalighat.png`];

    return {
      url: `${BASE_URL}/shop/${product.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
      images,
    };
  });

  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1.0,
      images: [
        `${BASE_URL}/images/hero-studio.png`,
        `${BASE_URL}/images/principal-sudeshna.png`,
        `${BASE_URL}/images/painting-mediums.png`,
        `${BASE_URL}/images/pencil-sketch.png`,
        `${BASE_URL}/images/art-watercolour.png`,
      ],
    },
    {
      url: `${BASE_URL}/shop`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9,
      images: products.slice(0, 12).map((p) => encodeAbsolute(p.media?.[0]?.url || "/images/art-kalighat.png")),
    },
    {
      url: `${BASE_URL}/gallery`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
      images: studentGalleryWorks.map((w) => encodeAbsolute(w.image)),
    },
    {
      url: `${BASE_URL}/faculty`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [
        `${BASE_URL}/images/cultural-art-workshop.png`,
        `${BASE_URL}/images/principal-sudeshna.png`,
      ],
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [
        `${BASE_URL}/images/hero-studio.png`,
        `${BASE_URL}/images/principal-sudeshna.png`,
      ],
    },
  ];

  return [...staticUrls, ...productUrls];
}
