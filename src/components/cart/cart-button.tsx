"use client";

import { useSyncExternalStore } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/store/cart";

const emptySubscribe = () => () => {};

export function CartButton() {
  const { openCart, getTotalItems } = useCart();
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const totalItems = isHydrated ? getTotalItems() : 0;

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Cart, ${totalItems} items`}
      className="relative flex size-10 items-center justify-center rounded-full text-foreground transition hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring sm:size-11"
    >
      <ShoppingBag className="size-5" aria-hidden="true" />
      {totalItems > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-secondary font-mono text-[0.65rem] font-bold text-secondary-foreground shadow-xs animate-in zoom-in-50">
          {totalItems > 99 ? "99+" : totalItems}
        </span>
      )}
    </button>
  );
}
