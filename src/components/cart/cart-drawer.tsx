"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Palette, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/lib/store/cart";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, getTotalPrice, getTotalItems } =
    useCart();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close on ESC
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  return (
    <div className="relative z-50" aria-labelledby="cart-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-foreground/40 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
        <div
          ref={drawerRef}
          className="flex h-full w-screen max-w-md flex-col border-l border-border bg-background shadow-2xl animate-in slide-in-from-right duration-300"
        >
          {/* Header */}
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <ShoppingBag className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 id="cart-title" className="font-serif text-lg font-semibold text-foreground">
                  Your Art Collection
                </h2>
                <p className="font-bangla text-xs text-secondary leading-none">
                  নির্বাচিত শিল্পকর্ম ({totalItems})
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={closeCart}
              className="flex size-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition hover:bg-muted hover:text-foreground"
              aria-label="Close cart"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-gold/15 text-gold-foreground">
                  <Palette className="size-8 text-secondary" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-medium text-foreground">
                  Your art collection is empty
                </h3>
                <p className="mt-1.5 max-w-xs text-xs text-muted-foreground leading-relaxed">
                  Explore original paintings, kalighat pat, and crafts created with love by academy
                  students.
                </p>
                <Link
                  href="#shop"
                  onClick={closeCart}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
                >
                  Explore Student Shop
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-border/60">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    {/* Artwork Thumbnail */}
                    {item.slug ? (
                      <Link
                        href={`/shop/${item.slug}`}
                        onClick={closeCart}
                        className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-border/80 bg-muted transition hover:opacity-90"
                      >
                        <Image
                          src={item.image || "/images/art-kalighat.png"}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </Link>
                    ) : (
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-border/80 bg-muted">
                        <Image
                          src={item.image || "/images/art-kalighat.png"}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}

                    {/* Details */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          {item.slug ? (
                            <Link
                              href={`/shop/${item.slug}`}
                              onClick={closeCart}
                              className="font-serif text-sm font-semibold text-foreground line-clamp-1 hover:text-secondary transition"
                            >
                              {item.name}
                            </Link>
                          ) : (
                            <h4 className="font-serif text-sm font-semibold text-foreground line-clamp-1">
                              {item.name}
                            </h4>
                          )}
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-muted-foreground hover:text-destructive transition"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="size-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="mt-0.5 text-[0.72rem] text-muted-foreground">
                          {item.categoryName}
                        </p>
                        {item.studentArtist && (
                          <p className="text-[0.7rem] font-medium text-secondary">
                            Artist: {item.studentArtist}
                          </p>
                        )}
                      </div>

                      {/* Quantity & Price */}
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1 rounded-full border border-border bg-card px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex size-5 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex size-5 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>

                        <p className="font-serif text-sm font-bold text-foreground">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer & Checkout Action */}
          {items.length > 0 && (
            <div className="border-t border-border bg-card/60 p-5 backdrop-blur-sm sm:px-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-serif text-lg font-bold text-foreground">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>
              <p className="mt-1 text-[0.7rem] text-muted-foreground">
                Shipping calculated at checkout. Certified original student art piece.
              </p>

              <div className="mt-4 flex flex-col gap-2">
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Proceed to Checkout
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={closeCart}
                  className="h-10 w-full text-center text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
