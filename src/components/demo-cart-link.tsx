"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useDemoCart } from "@/components/demo-cart-provider";

export function DemoCartLink() {
  const { itemCount } = useDemoCart();
  const itemLabel = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;

  return (
    <Link
      href="/shop#cart"
      aria-label={`Demo cart, ${itemLabel}`}
      className="relative flex size-11 items-center justify-center rounded-full text-foreground transition hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
    >
      <ShoppingBag className="size-5" aria-hidden="true" />
      {itemCount > 0 ? (
        <span className="absolute -right-0.5 -top-0.5 flex min-w-5 items-center justify-center rounded-full bg-secondary px-1 text-[0.65rem] font-bold leading-5 text-secondary-foreground">
          {itemCount > 99 ? "99+" : itemCount}
        </span>
      ) : null}
    </Link>
  );
}
