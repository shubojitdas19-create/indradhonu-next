"use server";

import { getStoreProducts, submitStoreOrder, submitStoreReview, Product } from "./api/client";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";
const STORE_SLUG = process.env.NEXT_PUBLIC_STORE_SLUG || "indradhonu";

export async function submitLeadAction(payload: {
  name: string;
  phone: string;
  address?: string;
  message?: string;
}) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/storefront/${STORE_SLUG}/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: String(payload.name ?? "").trim(),
        phone: String(payload.phone ?? "").trim(),
        address: String(payload.address ?? "Kolkata, WB").trim(),
        message: String(payload.message ?? "").trim(),
      }),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("submitLeadAction Error:", error);
    return { success: false, error: "Failed to submit enquiry. Please try again." };
  }
}

export async function submitOrderAction(payload: {
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  shippingAddress: string;
  totalAmount: number;
  paymentMethod: "COD" | "ONLINE";
  items: { productId: string; quantity: number; price: number }[];
}) {
  try {
    const result = await submitStoreOrder(payload);
    return result;
  } catch (error) {
    console.error("submitOrderAction Error:", error);
    return { success: false, error: "Failed to connect to checkout service. Please try again." };
  }
}

export async function submitReviewAction(payload: {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  rating: number;
  text: string;
  productId?: string;
}) {
  try {
    const result = await submitStoreReview(payload);
    return result;
  } catch (error) {
    console.error("submitReviewAction Error:", error);
    return { success: false, error: "Failed to submit review. Please try again." };
  }
}

export async function filterProductsAction(categorySlug: string): Promise<Product[]> {
  try {
    return await getStoreProducts(categorySlug);
  } catch (error) {
    console.error("filterProductsAction Error:", error);
    return [];
  }
}
