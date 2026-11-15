"use client";

import {
  createContext,
  type PropsWithChildren,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { studentShopProducts } from "@/lib/student-artwork";

export type DemoCartLine = {
  product: (typeof studentShopProducts)[number];
  quantity: number;
};

type DemoCartContextValue = {
  items: DemoCartLine[];
  itemCount: number;
  demoSubtotal: number;
  addItem: (productId: string) => void;
  removeOne: (productId: string) => void;
  clearCart: () => void;
};

const DemoCartContext = createContext<DemoCartContextValue | null>(null);

export function DemoCartProvider({ children }: PropsWithChildren) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const addItem = useCallback((productId: string) => {
    setQuantities((current) => ({
      ...current,
      [productId]: (current[productId] ?? 0) + 1,
    }));
  }, []);

  const removeOne = useCallback((productId: string) => {
    setQuantities((current) => {
      const quantity = current[productId] ?? 0;
      if (quantity <= 1) {
        const remaining = { ...current };
        delete remaining[productId];
        return remaining;
      }
      return { ...current, [productId]: quantity - 1 };
    });
  }, []);

  const clearCart = useCallback(() => setQuantities({}), []);

  const items = useMemo(
    () =>
      studentShopProducts.flatMap((product) => {
        const quantity = quantities[product.id] ?? 0;
        return quantity > 0 ? [{ product, quantity }] : [];
      }),
    [quantities],
  );

  const value = useMemo(() => {
    const itemCount = items.reduce((total, item) => total + item.quantity, 0);
    const demoSubtotal = items.reduce(
      (total, item) => total + item.product.demoPrice * item.quantity,
      0,
    );

    return { items, itemCount, demoSubtotal, addItem, removeOne, clearCart };
  }, [items, addItem, removeOne, clearCart]);

  return <DemoCartContext.Provider value={value}>{children}</DemoCartContext.Provider>;
}

export function useDemoCart() {
  const context = useContext(DemoCartContext);
  if (!context) {
    throw new Error("useDemoCart must be used within DemoCartProvider");
  }
  return context;
}
