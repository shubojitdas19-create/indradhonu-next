"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Palette, Sparkles } from "lucide-react";
import { Product, StoreCategory } from "@/lib/api/client";
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from "@/lib/api/fallback-data";
import { buildArtworkWhatsAppHref, site } from "@/lib/site";

type StudentShopSectionProps = {
  fullPage?: boolean;
  initialProducts?: Product[];
  initialCategories?: StoreCategory[];
  initialCategory?: string;
};

export function StudentShopSection({
  fullPage = false,
  initialProducts = FALLBACK_PRODUCTS,
  initialCategories = FALLBACK_CATEGORIES,
  initialCategory = "all",
}: StudentShopSectionProps) {
  const products = useMemo(
    () => (initialProducts && initialProducts.length > 0 ? initialProducts : FALLBACK_PRODUCTS),
    [initialProducts]
  );

  const categories = useMemo(() => {
    const candidates =
      initialCategories && initialCategories.length > 0 ? initialCategories : FALLBACK_CATEGORIES;
    const matched = candidates.filter((cat) =>
      products.some((p) => (p.category?.slug || p.categoryId) === cat.slug)
    );
    if (matched.length > 0) return matched;

    const derived = new Map<string, StoreCategory>();
    for (const p of products) {
      if (p.category) derived.set(p.category.slug, p.category);
    }
    return Array.from(derived.values());
  }, [initialCategories, products]);

  const validInitialCat =
    initialCategory &&
    initialCategory !== "all" &&
    categories.some((c) => c.slug === initialCategory)
      ? initialCategory
      : "all";

  const [activeCategory, setActiveCategory] = useState<string>(validInitialCat);

  const getProductBadge = (product: Product) => {
    if (product.slug.includes("kalighat")) return "Kalighat Pat";
    switch (product.category?.slug) {
      case "devotional-art":
        return "Devotional";
      case "portraits-figurative":
        return "Portraiture";
      case "nature-heritage":
        return "Landscape & Art";
      case "folk-textiles":
        return "Painted Textile";
      case "bottle-art-craft":
        return "3D Bottle Craft";
      default:
        return "Original Art";
    }
  };

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((p) => {
      const catSlug = p.category?.slug || p.categoryId;
      return catSlug === activeCategory;
    });
  }, [products, activeCategory]);

  const displayProducts = fullPage ? filteredProducts : filteredProducts.slice(0, 8);
  const titleId = fullPage ? "full-shop-title" : "shop-title";
  const HeadingTag = fullPage ? "h1" : "h2";

  return (
    <section
      id={fullPage ? "full-shop" : "shop"}
      aria-labelledby={titleId}
      className="relative scroll-mt-24 overflow-hidden bg-foreground text-background"
    >
      <div className="rainbow-rule h-1.5 w-full" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 md:px-8 lg:py-16">
        {/* Section Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/5 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-gold">
              <span className="size-2 rounded-full bg-gold animate-pulse" aria-hidden="true" />
              Original Art &amp; Craft Shop · শিল্প ও কারুশিল্প সংগ্রহ
            </p>
            <HeadingTag
              id={titleId}
              className="mt-4 text-balance font-serif text-3xl font-bold leading-tight text-background sm:text-4xl lg:text-5xl"
            >
              Original Masterpieces, Made to Cherish
              <span className="mt-1 block font-bangla text-3xl font-bold leading-snug text-gold sm:text-4xl lg:text-[2.75rem]">
                হাতের তৈরি মৌলিক শিল্পকর্ম ও কারুশিল্প
              </span>
            </HeadingTag>
            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-background/75 sm:text-base">
              Acquire original paintings, Kalighat pat, hand-painted textiles, and 3D relief crafts from Indradhonu Art Academy. Tap any piece to view details or ask the price directly on WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            {fullPage ? (
              <Link
                href="/gallery"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-background/25 px-4 py-2 text-sm font-bold text-background transition hover:border-gold hover:text-gold"
              >
                Visit Studio Gallery
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                href="/shop"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-background/25 px-4 py-2 text-sm font-bold text-background transition hover:border-gold hover:text-gold"
              >
                View All {products.length} Creations
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            )}

            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#197a4a] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#14683e]"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Custom Order on WhatsApp
            </a>
          </div>
        </div>

        {/* Dynamic Category Filter Pills */}
        {categories.length > 0 && (
          <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeCategory === "all"
                  ? "bg-gold text-gold-foreground shadow-xs"
                  : "border border-background/20 bg-background/10 text-background/80 hover:bg-background/15"
              }`}
            >
              All Creations ({products.length}) · সমস্ত কাজ
            </button>
            {categories.map((cat) => {
              const catCount = products.filter(
                (p) => (p.category?.slug || p.categoryId) === cat.slug
              ).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    activeCategory === cat.slug
                      ? "bg-gold text-gold-foreground shadow-xs"
                      : "border border-background/20 bg-background/10 text-background/80 hover:bg-background/15"
                  }`}
                >
                  {cat.name} ({catCount})
                </button>
              );
            })}
          </div>
        )}

        {/* Product Grid */}
        {displayProducts.length === 0 ? (
          <div className="mt-8 flex h-56 flex-col items-center justify-center rounded-2xl border border-background/15 bg-background/5 p-8 text-center text-background/75">
            <Palette className="size-10 text-gold/70" />
            <p className="mt-3 font-serif text-lg font-medium text-background">
              No artwork listed in this category yet.
            </p>
            <p className="mt-1 text-xs text-background/60">
              New paintings and crafts from our studio are added weekly.
            </p>
          </div>
        ) : (
          <ul className="mt-7 grid grid-cols-2 items-stretch gap-3 sm:mt-9 sm:gap-5 md:grid-cols-4">
            {displayProducts.map((product) => {
              const coverImage = product.media?.[0]?.url || "/images/art-kalighat.png";
              const specs = product.specifications || [];
              const artistSpec = specs.find((s) => s.label.toLowerCase() === "artist")?.value;
              const mediumSpec = specs.find((s) => s.label.toLowerCase() === "medium")?.value;
              const whatsAppUrl = buildArtworkWhatsAppHref(
                product.name,
                product.slug,
                artistSpec,
                mediumSpec
              );

              return (
                <li
                  key={product.id}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-2xl bg-background text-foreground shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                >
                  {/* Artwork Image Museum Frame (object-contain prevents slicing tall portraits/bottles) */}
                  <Link
                    href={`/shop/${product.slug}`}
                    className="relative block aspect-[0.84/1] overflow-hidden bg-[#f4efe5] p-2.5 sm:p-3"
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-xl bg-background/70">
                      <Image
                        src={coverImage}
                        alt={product.name}
                        fill
                        sizes="(min-width: 768px) 25vw, 46vw"
                        className="object-contain p-1 transition duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-background/95 px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.08em] text-foreground shadow-xs sm:left-4 sm:top-4">
                      {getProductBadge(product)}
                    </span>
                    {product.isFeatured && (
                      <span className="absolute right-3.5 top-3.5 flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[0.6rem] font-bold text-gold-foreground shadow-xs sm:right-4 sm:top-4">
                        <Sparkles className="size-2.5" />
                        Featured
                      </span>
                    )}
                  </Link>

                  {/* Artwork Metadata & WhatsApp Price Enquiry */}
                  <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
                    <div>
                      <p className="line-clamp-1 text-[0.6rem] font-bold uppercase tracking-[0.08em] text-secondary sm:text-[0.68rem]">
                        {mediumSpec || product.category?.name || "Original Creation"}
                      </p>
                      <Link href={`/shop/${product.slug}`}>
                        <h3 className="mt-0.5 line-clamp-2 font-serif text-sm font-bold leading-snug text-foreground transition hover:text-secondary sm:text-base">
                          {product.name}
                        </h3>
                      </Link>
                      {artistSpec && (
                        <p className="mt-1 line-clamp-1 text-[0.7rem] font-medium text-muted-foreground sm:text-xs">
                          By <span className="text-foreground">{artistSpec}</span>
                        </p>
                      )}
                    </div>

                    <div className="mt-3 flex flex-col gap-2 border-t border-border/80 pt-2.5">
                      <div className="flex items-center justify-between text-[0.65rem] font-semibold text-muted-foreground sm:text-xs">
                        <span>Price on Request</span>
                        <Link
                          href={`/shop/${product.slug}`}
                          className="font-bold text-primary hover:underline"
                        >
                          Details ↗
                        </Link>
                      </div>

                      <a
                        href={whatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[#197a4a] px-3 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#14683e]"
                        aria-label={`Ask price for ${product.name} on WhatsApp`}
                      >
                        <MessageCircle className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>Ask Price on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
