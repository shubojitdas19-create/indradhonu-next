"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Palette, ShoppingBag, Sparkles } from "lucide-react";
import { Product, StoreCategory } from "@/lib/api/client";
import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS } from "@/lib/api/fallback-data";
import { useCart } from "@/lib/store/cart";

type StudentShopSectionProps = {
  fullPage?: boolean;
  initialProducts?: Product[];
  initialCategories?: StoreCategory[];
};

export function StudentShopSection({
  fullPage = false,
  initialProducts = FALLBACK_PRODUCTS,
  initialCategories = FALLBACK_CATEGORIES,
}: StudentShopSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [addedId, setAddedId] = useState<string | null>(null);

  const { addItem, openCart, getTotalItems } = useCart();
  const totalItems = getTotalItems();

  const categories = initialCategories && initialCategories.length > 0 ? initialCategories : FALLBACK_CATEGORIES;
  const products = initialProducts && initialProducts.length > 0 ? initialProducts : FALLBACK_PRODUCTS;

  // Filter products by active category
  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((p) => {
      const catSlug = p.category?.slug || p.categoryId;
      return catSlug === activeCategory;
    });
  }, [products, activeCategory]);

  const handleAddToCart = (product: Product) => {
    const specs = product.specifications || [];
    const artistSpec = specs.find((s) => s.label.toLowerCase() === "artist")?.value;
    const coverImage = product.media?.[0]?.url || "/images/art-kalighat.png";

    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: Number(product.basePrice),
      image: coverImage,
      quantity: 1,
      categoryName: product.category?.name || "Student Artwork",
      studentArtist: artistSpec,
    });

    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const displayProducts = fullPage ? filteredProducts : filteredProducts.slice(0, 4);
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
              Student Art Gallery &amp; Shop · শিক্ষার্থীর শিল্পকর্ম
            </p>
            <HeadingTag
              id={titleId}
              className="mt-4 text-balance font-serif text-3xl font-bold leading-tight text-background sm:text-4xl lg:text-5xl"
            >
              Original Masterpieces, Made to Cherish
              <span className="mt-1 block font-bangla text-3xl font-bold leading-snug text-gold sm:text-4xl lg:text-[2.75rem]">
                শিক্ষার্থীদের শিল্পসৃষ্টি, আপনার গৃহকোণে
              </span>
            </HeadingTag>
            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-background/75 sm:text-base">
              Every purchase directly supports our young artists and student scholarship fund.
              Original paintings, Kalighat pat, and handicrafts authenticated by the academy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            {fullPage ? (
              <Link
                href="/#gallery"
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
                View Full Collection
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            )}

            <button
              type="button"
              onClick={openCart}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-bold text-gold-foreground shadow-sm transition hover:-translate-y-0.5 active:scale-95"
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              Cart <span className="tabular-nums">({totalItems})</span>
            </button>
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
              All Artwork · সমস্ত কাজ
            </button>
            {categories.map((cat) => (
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
                {cat.name}
              </button>
            ))}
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
              New paintings and crafts from our studio classes are added weekly.
            </p>
          </div>
        ) : (
          <ul className="mt-7 grid grid-cols-2 items-start gap-3 sm:mt-9 sm:gap-5 md:grid-cols-4">
            {displayProducts.map((product) => {
              const coverImage = product.media?.[0]?.url || "/images/art-kalighat.png";
              const specs = product.specifications || [];
              const artistSpec = specs.find((s) => s.label.toLowerCase() === "artist")?.value;
              const mediumSpec = specs.find((s) => s.label.toLowerCase() === "medium")?.value;
              const isAdded = addedId === product.id;

              return (
                <li
                  key={product.id}
                  className="group min-w-0 overflow-hidden rounded-2xl bg-background text-foreground shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                >
                  {/* Artwork Image Frame */}
                  <Link
                    href={`/shop/${product.slug}`}
                    className="relative block aspect-[1.18/1] overflow-hidden bg-muted sm:aspect-[1.25/1]"
                  >
                    <Image
                      src={coverImage}
                      alt={product.name}
                      fill
                      sizes="(min-width: 768px) 25vw, 46vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-background/95 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-foreground shadow-xs sm:left-3 sm:top-3">
                      Original Art
                    </span>
                    {product.isFeatured && (
                      <span className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[0.62rem] font-bold text-gold-foreground shadow-xs sm:right-3 sm:top-3">
                        <Sparkles className="size-3" />
                        Featured
                      </span>
                    )}
                  </Link>

                  {/* Artwork Metadata */}
                  <div className="p-3 sm:p-4">
                    <div className="min-h-[3rem]">
                      <p className="line-clamp-1 text-[0.6rem] font-bold uppercase tracking-[0.08em] text-secondary sm:text-[0.68rem]">
                        {mediumSpec || product.category?.name || "Student Artwork"}
                      </p>
                      <Link href={`/shop/${product.slug}`}>
                        <h3 className="mt-0.5 line-clamp-1 font-serif text-sm font-bold leading-snug text-foreground transition hover:text-secondary sm:text-base">
                          {product.name}
                        </h3>
                      </Link>
                    </div>

                    {artistSpec && (
                      <p className="mt-1 line-clamp-1 text-[0.72rem] font-medium text-muted-foreground sm:text-xs">
                        By <span className="text-foreground">{artistSpec}</span>
                      </p>
                    )}

                    <div className="mt-3 flex items-center justify-between gap-1.5 border-t border-border/80 pt-2.5">
                      <div>
                        <span className="block text-[0.58rem] font-semibold text-muted-foreground">
                          Direct Price
                        </span>
                        <span className="font-serif text-base font-bold tabular-nums text-foreground sm:text-lg">
                          ₹{Number(product.basePrice).toLocaleString("en-IN")}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        className={`flex size-9 items-center justify-center rounded-full transition shadow-xs ${
                          isAdded
                            ? "bg-green-600 text-white"
                            : "bg-primary text-primary-foreground hover:bg-gold hover:text-gold-foreground"
                        }`}
                        aria-label={`Add ${product.name} to cart`}
                        title="Add to art collection"
                      >
                        {isAdded ? (
                          <Check className="size-4 animate-in zoom-in" />
                        ) : (
                          <ShoppingBag className="size-4" />
                        )}
                      </button>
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
