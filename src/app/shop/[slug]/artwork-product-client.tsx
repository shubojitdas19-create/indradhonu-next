"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronRight,
  Maximize2,
  PackageCheck,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
  Share2,
} from "lucide-react";
import { Product, StoreReview } from "@/lib/api/client";
import { useCart } from "@/lib/store/cart";
import { submitReviewAction } from "@/lib/actions";

type ArtworkProductClientProps = {
  product: Product;
  relatedProducts: Product[];
  initialReviews?: StoreReview[];
};

export function ArtworkProductClient({
  product,
  relatedProducts,
  initialReviews = [],
}: ArtworkProductClientProps) {
  const router = useRouter();
  const { addItem, openCart } = useCart();

  const mediaList = product.media && product.media.length > 0
    ? product.media
    : [{ id: "m-def", url: "/images/art-kalighat.png", mediaType: "image" as const, sortOrder: 0 }];

  const [activeImage, setActiveImage] = useState<string>(mediaList[0].url);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [framedView, setFramedView] = useState<boolean>(true);
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Review modal state
  const [showReviewModal, setShowReviewModal] = useState<boolean>(false);
  const [reviewName, setReviewName] = useState<string>("");
  const [reviewEmail, setReviewEmail] = useState<string>("");
  const [reviewLocation, setReviewLocation] = useState<string>("");
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewText, setReviewText] = useState<string>("");
  const [isSubmittingReview, setIsSubmittingReview] = useState<boolean>(false);
  const [reviewSubmitted, setReviewSubmitted] = useState<boolean>(false);
  const [reviewsList, setReviewsList] = useState<StoreReview[]>(initialReviews);

  const specs = product.specifications || [];
  const artistSpec = specs.find((s) => s.label.toLowerCase() === "artist")?.value || "Academy Student Artist";
  const mediumSpec = specs.find((s) => s.label.toLowerCase() === "medium")?.value || product.category?.name || "Original Medium";
  const dimensionsSpec = specs.find((s) => s.label.toLowerCase() === "dimensions")?.value || specs.find((s) => s.label.toLowerCase() === "height")?.value || "Studio Standard Size";
  const framingSpec = specs.find((s) => s.label.toLowerCase() === "framing")?.value || specs.find((s) => s.label.toLowerCase() === "finish")?.value || "Mount Board Included";

  const price = Number(product.basePrice);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: price,
      image: activeImage,
      quantity: quantity,
      categoryName: product.category?.name || "Student Artwork",
      studentArtist: artistSpec,
    });

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      openCart();
    }, 600);
  };

  const handleBuyNow = () => {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: price,
      image: activeImage,
      quantity: quantity,
      categoryName: product.category?.name || "Student Artwork",
      studentArtist: artistSpec,
    });
    router.push("/checkout");
  };

  const handleShare = async () => {
    if (typeof window !== "undefined") {
      try {
        if (navigator.share) {
          await navigator.share({
            title: product.name,
            text: `Original artwork by ${artistSpec} from Indradhonu Art Academy`,
            url: window.location.href,
          });
        } else {
          await navigator.clipboard.writeText(window.location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }
      } catch {
        // Ignored if user cancels share
      }
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingReview(true);

    const res = await submitReviewAction({
      name: reviewName,
      email: reviewEmail,
      location: reviewLocation || "Kolkata, WB",
      rating: reviewRating,
      text: reviewText,
      productId: product.id,
    });

    if (res.success) {
      setReviewSubmitted(true);
      setReviewsList((prev) => [
        {
          id: `rev-${Date.now()}`,
          customerName: reviewName,
          location: reviewLocation || "Kolkata, WB",
          rating: reviewRating,
          text: reviewText,
          isVerified: false,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);

      setTimeout(() => {
        setShowReviewModal(false);
        setReviewSubmitted(false);
        setReviewName("");
        setReviewEmail("");
        setReviewLocation("");
        setReviewText("");
      }, 1500);
    } else {
      alert("Could not submit review: " + (res.error || "Please try again."));
    }
    setIsSubmittingReview(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Rainbow Decorative Rule */}
      <div className="rainbow-rule h-1.5 w-full" aria-hidden="true" />

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground sm:text-sm"
        >
          <Link href="/" className="transition hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="size-3.5 text-border" />
          <Link href="/shop" className="transition hover:text-foreground">
            Student Art Shop
          </Link>
          <ChevronRight className="size-3.5 text-border" />
          {product.category && (
            <>
              <Link
                href={`/shop?category=${product.category.slug}`}
                className="transition hover:text-foreground"
              >
                {product.category.name}
              </Link>
              <ChevronRight className="size-3.5 text-border" />
            </>
          )}
          <span className="max-w-[200px] truncate text-foreground font-semibold sm:max-w-[350px]">
            {product.name}
          </span>
        </nav>

        {/* Product Layout Grid */}
        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* ========================================================= */}
          {/* LEFT: Artwork Gallery & Frame Preview (5-6 cols) */}
          {/* ========================================================= */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="sticky top-24 space-y-4">
              {/* Frame View Toggle */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 rounded-full border border-border bg-card p-1 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setFramedView(true)}
                    className={`rounded-full px-3 py-1 transition ${
                      framedView
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Gallery Frame View
                  </button>
                  <button
                    type="button"
                    onClick={() => setFramedView(false)}
                    className={`rounded-full px-3 py-1 transition ${
                      !framedView
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Original Artwork
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition hover:bg-muted hover:text-foreground"
                    title="Share Artwork"
                    aria-label="Share artwork link"
                  >
                    <Share2 className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsZoomed(true)}
                    className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition hover:bg-muted hover:text-foreground"
                    title="Zoom High-Resolution Artwork"
                    aria-label="Zoom artwork preview"
                  >
                    <Maximize2 className="size-4" />
                  </button>
                </div>
              </div>

              {/* Main Artwork Stage */}
              <div
                className={`relative overflow-hidden transition-all duration-500 ${
                  framedView
                    ? "rounded-2xl border-[14px] sm:border-[18px] border-[#2c221a] bg-[#fbf9f4] p-5 sm:p-8 shadow-2xl ring-1 ring-black/10"
                    : "rounded-2xl border border-border/80 bg-muted/40 p-2 shadow-lg"
                }`}
              >
                <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-lg">
                  <Image
                    src={activeImage}
                    alt={product.name}
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition duration-700 hover:scale-[1.03]"
                  />

                  {/* Authenticity Watermark Stamp */}
                  <div className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 text-[0.65rem] font-bold tracking-wider text-foreground shadow-md backdrop-blur-xs">
                    <ShieldCheck className="size-3.5 text-secondary" />
                    <span>INDRADHONU AUTHENTICATED</span>
                  </div>

                  {product.isFeatured && (
                    <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-gold px-2.5 py-1 text-[0.65rem] font-bold text-gold-foreground shadow-sm">
                      <Sparkles className="size-3" />
                      Featured Masterpiece
                    </div>
                  )}
                </div>
              </div>

              {/* Thumbnail Strip */}
              {mediaList.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {mediaList.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveImage(m.url)}
                      className={`relative size-16 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                        activeImage === m.url
                          ? "border-primary ring-2 ring-primary/20"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image src={m.url} alt="Thumbnail" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Lightbox / Zoom Modal */}
              {isZoomed && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setIsZoomed(false)}
                    className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 transition"
                    aria-label="Close high-res preview"
                  >
                    <X className="size-6" />
                  </button>
                  <div className="relative max-h-[85vh] max-w-[85vw] aspect-[4/4.5] w-full">
                    <Image
                      src={activeImage}
                      alt={product.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              )}

              {/* Copy Notification Toast */}
              {copied && (
                <div className="rounded-xl bg-primary/10 border border-primary/20 p-2.5 text-center text-xs font-semibold text-primary">
                  Artwork link copied to clipboard!
                </div>
              )}
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT: Artwork Metadata, Pricing, Actions (6 cols) */}
          {/* ========================================================= */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-6">
            {/* Category & Badge */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-secondary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-secondary">
                {product.category?.name || "Student Artwork"}
              </span>
              <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-foreground">
                Original 1-of-1 Piece
              </span>
            </div>

            {/* Title & Bengali Subtitle */}
            <div>
              <h1 className="font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
                {product.name}
              </h1>
              <p className="mt-1 font-bangla text-xl font-medium text-secondary sm:text-2xl">
                শিক্ষার্থীর মৌলিক সৃষ্টি · ইন্দ্রধনু আর্ট অ্যাকাডেমি
              </p>
            </div>

            {/* Student Artist Box */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-border bg-card p-4 shadow-xs">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Palette className="size-6" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[0.7rem] font-bold uppercase tracking-wider text-muted-foreground">
                  Student Artist &amp; Studio Mentorship
                </p>
                <h3 className="font-serif text-base font-bold text-foreground">
                  {artistSpec}
                </h3>
                <p className="text-xs text-muted-foreground">
                  Guided under Principal Sudeshna Chakraborty · Haltu Studio
                </p>
              </div>
            </div>

            {/* Price & Student Support Banner */}
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Direct Studio Acquisition Price
                  </span>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-serif text-3xl font-bold tabular-nums text-foreground sm:text-4xl">
                      ₹{price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-green-700 font-semibold bg-green-500/10 rounded-full px-2.5 py-0.5">
                      Free Kolkata Delivery
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[0.68rem] font-bold text-primary">
                    <PackageCheck className="size-3.5" />
                    In Studio Stock
                  </span>
                </div>
              </div>

              <p className="mt-3 border-t border-border/80 pt-3 text-xs leading-relaxed text-muted-foreground">
                <strong className="text-foreground">100% Student Benefit:</strong> All proceeds
                directly fund young student scholarship grants and professional art supplies at
                Indradhonu Art Academy.
              </p>
            </div>

            {/* Action Buttons: Quantity, Add to Cart, Buy Now */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                {/* Quantity */}
                <div className="flex h-12 items-center rounded-full border border-border bg-card px-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex size-7 items-center justify-center rounded-full text-foreground hover:bg-muted font-bold"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-serif text-sm font-bold text-foreground tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex size-7 items-center justify-center rounded-full text-foreground hover:bg-muted font-bold"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-full font-bold text-sm shadow-sm transition active:scale-98 ${
                    isAdded
                      ? "bg-green-600 text-white"
                      : "bg-primary text-primary-foreground hover:bg-gold hover:text-gold-foreground"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="size-4 animate-in zoom-in" />
                      Added to Art Collection!
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="size-4" />
                      Add to Art Collection
                    </>
                  )}
                </button>
              </div>

              {/* Direct Buy Now Button */}
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-bold text-gold-foreground shadow-md transition hover:-translate-y-0.5 hover:shadow-lg active:scale-98"
              >
                Buy Now &amp; Proceed to Checkout
              </button>
            </div>

            {/* Studio Guarantees */}
            <div className="grid grid-cols-2 gap-3 border-y border-border py-4 text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Truck className="size-4 shrink-0 text-primary" />
                <span>Safely packed with acid-free glassine &amp; corner guards</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <ShieldCheck className="size-4 shrink-0 text-secondary" />
                <span>Signed Academy Certificate of Authenticity</span>
              </div>
            </div>

            {/* In-depth Artwork Specifications */}
            <div className="space-y-3">
              <h3 className="font-serif text-base font-bold text-foreground">
                Artwork Specifications
              </h3>
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <dl className="divide-y divide-border text-xs sm:text-sm">
                  <div className="grid grid-cols-3 px-4 py-3">
                    <dt className="font-medium text-muted-foreground">Medium</dt>
                    <dd className="col-span-2 font-semibold text-foreground">{mediumSpec}</dd>
                  </div>
                  <div className="grid grid-cols-3 px-4 py-3">
                    <dt className="font-medium text-muted-foreground">Dimensions</dt>
                    <dd className="col-span-2 font-semibold text-foreground">{dimensionsSpec}</dd>
                  </div>
                  <div className="grid grid-cols-3 px-4 py-3">
                    <dt className="font-medium text-muted-foreground">Framing Option</dt>
                    <dd className="col-span-2 font-semibold text-foreground">{framingSpec}</dd>
                  </div>
                  <div className="grid grid-cols-3 px-4 py-3">
                    <dt className="font-medium text-muted-foreground">Category</dt>
                    <dd className="col-span-2 font-semibold text-foreground">
                      {product.category?.name || "Student Artwork"}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 px-4 py-3">
                    <dt className="font-medium text-muted-foreground">Certificate</dt>
                    <dd className="col-span-2 font-semibold text-foreground">
                      Official Indradhonu Art Academy Seal &amp; Principal Signature
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Artwork Description & Artist Statement */}
            <div className="space-y-3">
              <h3 className="font-serif text-base font-bold text-foreground">
                About this Masterpiece
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {product.description ||
                  "Original student artwork created under the fine arts mentorship curriculum at Indradhonu Art Academy, Haltu, Kolkata. Painted with meticulous observational devotion and certified for provenance."}
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* Customer & Patron Reviews for this Artwork */}
        {/* ========================================================= */}
        <div className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
                Collector Voices · গুণীজনদের মূল্যায়ন
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-foreground sm:text-3xl">
                Reviews &amp; Appreciation
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowReviewModal(true)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-bold text-foreground transition hover:border-gold hover:text-gold"
            >
              Write an Artwork Review
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reviewsList.length > 0 ? (
              reviewsList.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs"
                >
                  <div className="flex items-center gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`size-3.5 ${
                          i < rev.rating ? "fill-gold text-gold" : "text-border"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-3 font-serif text-sm italic text-foreground leading-relaxed">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                  <div className="mt-4 border-t border-border/60 pt-3 flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-foreground text-xs">{rev.customerName}</h4>
                      {rev.location && (
                        <p className="text-[0.7rem] text-muted-foreground">{rev.location}</p>
                      )}
                    </div>
                    {rev.isVerified && (
                      <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-[0.65rem] font-semibold text-green-700">
                        Verified Patron
                      </span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground">
                <p className="font-serif text-base text-foreground">
                  Be the first to appreciate this artwork!
                </p>
                <p className="mt-1 text-xs">
                  Your words inspire our young learners to keep painting with passion.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* ========================================================= */}
        {/* RELATED STUDENT ARTWORKS */}
        {/* ========================================================= */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-16">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
                  More From This Atelier
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-foreground sm:text-3xl">
                  Related Student Works
                </h2>
              </div>
              <Link
                href="/shop"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-gold transition"
              >
                Browse Full Catalog <ChevronRight className="size-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-6">
              {relatedProducts.slice(0, 4).map((rel) => {
                const cover = rel.media?.[0]?.url || "/images/art-kalighat.png";
                const relSpecs = rel.specifications || [];
                const relArtist = relSpecs.find((s) => s.label.toLowerCase() === "artist")?.value;

                return (
                  <Link
                    key={rel.id}
                    href={`/shop/${rel.slug}`}
                    className="group overflow-hidden rounded-2xl border border-border/80 bg-card transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative aspect-[1.15/1] overflow-hidden bg-muted">
                      <Image
                        src={cover}
                        alt={rel.name}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3.5">
                      <h4 className="font-serif text-sm font-bold text-foreground line-clamp-1 group-hover:text-secondary transition">
                        {rel.name}
                      </h4>
                      {relArtist && (
                        <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                          By {relArtist}
                        </p>
                      )}
                      <p className="mt-2 font-serif font-bold text-sm text-foreground">
                        ₹{Number(rel.basePrice).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Review Submission Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-lg rounded-3xl bg-background p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              onClick={() => setShowReviewModal(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-muted"
            >
              <X className="size-5" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-foreground">
              Review &ldquo;{product.name}&rdquo;
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Share your feedback on this artwork, technique, or student creation.
            </p>

            {reviewSubmitted ? (
              <div className="mt-6 flex flex-col items-center justify-center py-8 text-center text-green-600">
                <Check className="size-12 animate-in zoom-in" />
                <h4 className="mt-3 font-serif text-xl font-bold">Thank You!</h4>
                <p className="mt-1 text-xs text-muted-foreground">
                  Your appreciation has been submitted for this artwork.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground">Rating</label>
                  <div className="mt-1.5 flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="p-1"
                      >
                        <Star
                          className={`size-6 ${
                            star <= reviewRating ? "fill-gold text-gold" : "text-border"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-foreground">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="e.g. Swati Roy"
                      className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-foreground">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={reviewEmail}
                      onChange={(e) => setReviewEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground">Location</label>
                  <input
                    type="text"
                    value={reviewLocation}
                    onChange={(e) => setReviewLocation(e.target.value)}
                    placeholder="e.g. Ballygunge, Kolkata"
                    className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground">
                    Your Words of Encouragement *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Share what struck you about the painting, brushwork, or colours..."
                    className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-hidden"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmittingReview}
                    className="w-full rounded-full bg-primary py-3 text-sm font-bold text-primary-foreground transition hover:bg-gold hover:text-gold-foreground disabled:opacity-50"
                  >
                    {isSubmittingReview ? "Submitting..." : "Submit Artwork Review"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
