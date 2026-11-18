import type { MetadataRoute } from "next";
import { getStoreProducts } from "@/lib/api/client";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://indradhonu.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getStoreProducts();

  const productUrls: MetadataRoute.Sitemap = products.map((product) => {
    const images = product.media && product.media.length > 0
      ? product.media.map((m) => (m.url.startsWith("http") ? m.url : `${BASE_URL}${m.url}`))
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
      images: [
        `${BASE_URL}/images/art-kalighat.png`,
        `${BASE_URL}/images/art-watercolour.png`,
        `${BASE_URL}/images/bottle-art.png`,
      ],
    },
    {
      url: `${BASE_URL}/gallery`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
      images: [
        `${BASE_URL}/images/student-gallery-bengal.png`,
        `${BASE_URL}/images/student-gallery-folk.png`,
        `${BASE_URL}/images/student-gallery-lake.png`,
        `${BASE_URL}/images/student-gallery-river.png`,
      ],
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
