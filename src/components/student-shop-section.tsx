"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Minus, ShoppingBag } from "lucide-react";
import { DemoCartLine, useDemoCart } from "@/components/demo-cart-provider";
import { formatDemoPrice, studentShopProducts } from "@/lib/student-artwork";

type StudentShopSectionProps = {
  fullPage?: boolean;
};

export function StudentShopSection({ fullPage = false }: StudentShopSectionProps) {
  const { items, itemCount, demoSubtotal, addItem, removeOne, clearCart } = useDemoCart();
  const products = fullPage ? studentShopProducts : studentShopProducts.slice(0, 4);
  const quantities = new Map(items.map((item) => [item.product.id, item.quantity]));
  const titleId = fullPage ? "full-shop-title" : "shop-title";

  return (
    <section
      id={fullPage ? "full-shop" : "shop"}
      aria-labelledby={titleId}
      className="relative scroll-mt-24 overflow-hidden bg-foreground text-background"
    >
      <div className="rainbow-rule h-1.5 w-full" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 md:px-8 lg:py-16">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/5 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-gold">
              <span className="size-2 rounded-full bg-gold" aria-hidden="true" />
              Student art shop <span aria-hidden="true">·</span> শিক্ষার্থীদের শিল্পকর্ম
            </p>
            <h2
              id={titleId}
              className="mt-4 text-balance font-serif text-3xl font-bold leading-tight text-background sm:text-4xl lg:text-5xl"
            >
              Student art, made to share
              <span className="mt-1 block font-bangla text-3xl font-bold leading-snug text-gold sm:text-4xl lg:text-[2.75rem]">
                শিক্ষার্থীদের আঁকা, সবার জন্য
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-background/75 sm:text-base">
              Browse a small selection of student-inspired work with demo prices. Try the cart preview; purchases and checkout are not enabled.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {fullPage ? (
              <Link
                href="/#gallery"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-background/25 px-4 py-2 text-sm font-bold text-background transition hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Visit the gallery
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            ) : null}
            <Link
              href="#cart"
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-bold text-gold-foreground transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <ShoppingBag className="size-4" aria-hidden="true" />
              Cart <span className="tabular-nums">{itemCount}</span>
            </Link>
          </div>
        </div>

        <ul className="mt-7 grid grid-cols-2 items-start gap-3 sm:mt-9 sm:gap-5 md:grid-cols-4">
          {products.map((product) => {
            const quantity = quantities.get(product.id) ?? 0;

            return (
              <li key={product.id} className="min-w-0 overflow-hidden rounded-2xl bg-background text-foreground shadow-[0_12px_30px_-20px_rgba(0,0,0,0.7)]">
                <div className="relative aspect-[1.18/1] overflow-hidden bg-muted sm:aspect-[1.25/1]">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(min-width: 768px) 25vw, 46vw"
                    className="object-cover transition duration-700 hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-background/95 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-foreground shadow-sm sm:left-3 sm:top-3">
                    Demo artwork
                  </span>
                </div>
                <div className="p-2.5 sm:p-3.5">
                  <div className="min-h-[3.1rem]">
                    <p className="line-clamp-1 text-[0.58rem] font-bold uppercase tracking-[0.08em] text-secondary sm:text-[0.65rem]">{product.medium}</p>
                    <h3 className="mt-0.5 line-clamp-1 font-serif text-sm font-bold leading-snug text-foreground sm:text-base">{product.title}</h3>
                  </div>
                  <p className="mt-1 line-clamp-2 min-h-8 text-[0.68rem] leading-4 text-muted-foreground sm:text-xs">{product.description}</p>
                  <div className="mt-2 flex items-center justify-between gap-1.5 border-t border-border pt-2">
                    <div>
                      <span className="block text-[0.55rem] font-semibold text-muted-foreground">Demo price</span>
                      <span className="font-serif text-base font-bold tabular-nums text-foreground sm:text-lg">{formatDemoPrice(product.demoPrice)}</span>
                    </div>
                    <span className="rounded-full bg-gold/20 px-2 py-1 text-[0.62rem] font-bold text-gold-foreground">SAMPLE</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => addItem(product.id)}
                    aria-label={`${quantity > 0 ? "Add another" : "Add"} ${product.title} to demo cart`}
                    className="mt-2 inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full bg-primary px-2 text-[0.68rem] font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-xs"
                  >
                    <ShoppingBag className="size-4" aria-hidden="true" />
                    {quantity > 0 ? `Add another · ${quantity} in cart` : "Add to cart"}
                  </button>
                  <span className="sr-only" role="status" aria-live="polite">
                    {quantity > 0 ? `${product.title}, quantity ${quantity}, in demo cart.` : ""}
                  </span>
                </div>
              </li>
            );
          })}

        </ul>

        {!fullPage ? (
          <div className="mt-7 flex justify-center sm:mt-9">
            <Link
              href="/shop"
              className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-background/25 px-5 py-2.5 text-sm font-semibold text-background transition hover:border-gold hover:bg-gold hover:text-gold-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Browse all student artwork
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </div>
        ) : null}

        <DemoCartSummary
          items={items}
          itemCount={itemCount}
          demoSubtotal={demoSubtotal}
          onRemoveOne={removeOne}
          onClear={clearCart}
        />

        <p className="mt-4 text-xs leading-relaxed text-background/65">
          Artwork and prices are illustrative showcase content. The demo cart is temporary and does not place orders or accept payment.
        </p>
      </div>
    </section>
  );
}

type DemoCartSummaryProps = {
  items: DemoCartLine[];
  itemCount: number;
  demoSubtotal: number;
  onRemoveOne: (productId: string) => void;
  onClear: () => void;
};

function DemoCartSummary({ items, itemCount, demoSubtotal, onRemoveOne, onClear }: DemoCartSummaryProps) {
  return (
    <aside
      id="cart"
      aria-labelledby="demo-cart-title"
      className="mx-auto mt-7 max-w-3xl scroll-mt-28 rounded-2xl border border-background/15 bg-background/5 p-4 sm:mt-9 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-bangla text-sm font-semibold text-gold">কার্টের নমুনা · Demo cart</p>
          <h3 id="demo-cart-title" className="mt-1 font-serif text-xl font-bold text-background sm:text-2xl">
            Your selected pieces
          </h3>
          <p className="mt-1 text-xs text-background/65 sm:text-sm">
            <span aria-live="polite">{itemCount} {itemCount === 1 ? "item" : "items"}</span> · Demo subtotal only
          </p>
        </div>
        <div className="flex items-center gap-3">
          <p className="font-serif text-xl font-bold tabular-nums text-gold sm:text-2xl" aria-label={`Demo subtotal ${formatDemoPrice(demoSubtotal)}`}>
            {formatDemoPrice(demoSubtotal)}
          </p>
          {itemCount > 0 ? (
            <button
              type="button"
              onClick={onClear}
              className="min-h-10 rounded-full border border-background/20 px-3 text-xs font-semibold text-background/80 transition hover:border-background/50 hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Clear
            </button>
          ) : null}
        </div>
      </div>

      {items.length > 0 ? (
        <ul className="mt-4 divide-y divide-background/10 border-t border-background/10">
          {items.map(({ product, quantity }) => (
            <li key={product.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-background">{product.title}</p>
                <p className="mt-0.5 text-xs text-background/60">Qty {quantity} · {formatDemoPrice(product.demoPrice)} each</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <p className="text-sm font-bold tabular-nums text-background">{formatDemoPrice(product.demoPrice * quantity)}</p>
                <button
                  type="button"
                  onClick={() => onRemoveOne(product.id)}
                  aria-label={`Remove one ${product.title} from demo cart`}
                  className="flex size-9 items-center justify-center rounded-full border border-background/20 text-background/75 transition hover:border-background/50 hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <Minus className="size-4" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed border-background/20 px-4 py-3 text-sm leading-relaxed text-background/70">
          Add a sample piece above to see how the demo cart works. Checkout is not available.
        </p>
      )}

      <p className="sr-only" role="status" aria-live="polite">
        {itemCount === 0 ? "Demo cart is empty." : `${itemCount} ${itemCount === 1 ? "item" : "items"} in the demo cart.`}
      </p>
    </aside>
  );
}
