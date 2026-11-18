import { FALLBACK_CATEGORIES, FALLBACK_PRODUCTS, FALLBACK_REVIEWS } from "./fallback-data";

export type ProductMedia = {
  id: string;
  url: string;
  mediaType: "image" | "video";
  sortOrder: number;
};

export type ProductSpecification = {
  label: string;
  value: string;
};

export type ProductCategory = {
  id: string;
  name: string;
  slug: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  basePrice: string | number;
  discountPrice?: string | number | null;
  isFeatured: boolean;
  categoryId: string | null;
  category?: ProductCategory | null;
  media: ProductMedia[];
  specifications?: ProductSpecification[] | null;
  brand?: string | null;
};

export type StoreCategory = {
  id: string;
  name: string;
  slug: string;
};

export type StoreReview = {
  id: string;
  customerName: string;
  location?: string | null;
  rating: number;
  text: string;
  adminReply?: string | null;
  isVerified: boolean;
  createdAt: string;
};

export type StoreSettings = {
  storeName?: string;
  themeColor?: string;
  isCodEnabled: boolean;
  paymentProvider: string;
  flatShippingRate?: string | number;
  gatewayKeyId?: string | null;
};

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";
const STORE_ID = process.env.STORE_ID || process.env.NEXT_PUBLIC_STORE_ID || "e3819986-adc3-4045-a034-c261baf745a3";
const STORE_SLUG = process.env.NEXT_PUBLIC_STORE_SLUG || "indradhonu";

export async function fetchStorefront(endpoint: string, options?: RequestInit) {
  if (!STORE_ID) {
    console.warn("STORE_ID is missing from environment variables.");
    return null;
  }

  const cleanEndpoint = endpoint.startsWith("/") ? endpoint.slice(1) : endpoint;
  const separator = cleanEndpoint.includes("?") ? "&" : "?";
  const url = `${BACKEND_URL}/api/storefront/${cleanEndpoint}${separator}storeId=${STORE_ID}`;

  try {
    const fetchOptions: RequestInit = {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    };

    // 'next' cache config is only valid on the server in Next.js
    if (typeof window === "undefined") {
      Object.assign(fetchOptions, { next: { revalidate: 60 } });
    }

    const response = await fetch(url, fetchOptions);

    if (!response.ok) {
      console.warn(`[Storefront API] ${cleanEndpoint} returned status ${response.status}`);
      return null;
    }

    const json = await response.json();
    return json.success ? json.data : null;
  } catch (error) {
    console.warn(`[Storefront API] Notice for ${cleanEndpoint}:`, (error as Error)?.message || error);
    return null;
  }
}

// 1. Fetch Products with Safe Fallback
export async function getStoreProducts(categorySlug?: string, limit: number = 24): Promise<Product[]> {
  try {
    const query = new URLSearchParams();
    if (categorySlug && categorySlug !== "all") query.append("category", categorySlug);
    query.append("limit", limit.toString());

    const data = await fetchStorefront(`products?${query.toString()}`);
    if (Array.isArray(data) && data.length > 0) {
      return data;
    }
  } catch {
    // Handled below with fallback
  }

  // Graceful fallback to guaranteed student artworks
  if (categorySlug && categorySlug !== "all") {
    return FALLBACK_PRODUCTS.filter((p) => p.category?.slug === categorySlug);
  }
  return FALLBACK_PRODUCTS;
}

// 2. Fetch Single Product
export async function getStoreProductBySlug(slug: string): Promise<Product | null> {
  try {
    const data = await fetchStorefront(`products?slug=${slug}`);
    if (Array.isArray(data) && data.length > 0) return data[0];
    if (data && typeof data === "object") return data;
  } catch {
    // Handled below with fallback
  }

  return FALLBACK_PRODUCTS.find((p) => p.slug === slug) || null;
}

// 3. Fetch Categories with Safe Fallback
export async function getStoreCategories(): Promise<StoreCategory[]> {
  try {
    const data = await fetchStorefront("filters");
    if (data && Array.isArray(data.categories) && data.categories.length > 0) {
      return data.categories;
    }
  } catch {
    // Handled below with fallback
  }

  return FALLBACK_CATEGORIES;
}

// 4. Fetch Reviews with Safe Fallback
export async function getStoreReviews(): Promise<StoreReview[]> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/storefront/${STORE_SLUG}/reviews`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        return json.data;
      }
    }
  } catch {
    // Handled below with fallback
  }

  return FALLBACK_REVIEWS;
}

// 5. Submit Review
export async function submitStoreReview(payload: {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  rating: number;
  text: string;
  productId?: string;
}) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/storefront/${STORE_SLUG}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (e) {
    console.error("Failed to submit review:", e);
    return { success: false, error: "Network error submitting review" };
  }
}

// 6. Submit Checkout Order
export async function submitStoreOrder(payload: {
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  shippingAddress: string;
  totalAmount: number;
  paymentMethod: "COD" | "ONLINE";
  items: { productId: string; quantity: number; price: number }[];
}) {
  try {
    const res = await fetch(`${BACKEND_URL}/api/storefront/${STORE_SLUG}/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return await res.json();
  } catch (e) {
    console.error("Failed to submit order:", e);
    return { success: false, error: "Failed to connect to checkout service." };
  }
}

// 7. Submit Course Consultation Lead to Tenant Portal
export async function submitStoreLead(payload: {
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
        name: payload.name.trim(),
        phone: payload.phone.trim(),
        address: payload.address?.trim() || "Kolkata, WB",
        message: payload.message?.trim() || "",
      }),
    });
    return await res.json();
  } catch (e) {
    console.error("Failed to submit lead:", e);
    return { success: false, error: "Network error submitting consultation request" };
  }
}
