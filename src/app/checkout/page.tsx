"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Loader2,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { submitOrderAction } from "@/lib/actions";
import { useCart } from "@/lib/store/cart";

const emptySubscribe = () => () => {};

export default function CheckoutPage() {
  const { items, clearCart, getTotalPrice, getTotalItems } = useCart();
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    addressLine: "",
    city: "Kolkata",
    state: "West Bengal",
    pincode: "",
    orderNotes: "",
  });

  const [paymentMethod, setPaymentMethod] = useState<"COD" | "ONLINE">("COD");

  if (!isHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  const subtotal = getTotalPrice();
  const shipping = 0; // Free delivery for original student artwork
  const grandTotal = subtotal + shipping;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    const fullAddress = `${formData.addressLine}, ${formData.city}, ${formData.state} - ${formData.pincode}${
      formData.orderNotes ? ` (Notes: ${formData.orderNotes})` : ""
    }`;

    const payload = {
      customerName: formData.customerName,
      customerEmail: formData.customerEmail || undefined,
      customerPhone: formData.customerPhone,
      shippingAddress: fullAddress,
      totalAmount: grandTotal,
      paymentMethod: paymentMethod,
      items: items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
      })),
    };

    try {
      const result = await submitOrderAction(payload);

      if (result.success && result.orderNumber) {
        setOrderSuccess(result.orderNumber);
        clearCart();
      } else {
        setErrorMessage(result.error || "Failed to process your order. Please try again.");
      }
    } catch (err) {
      console.error("Checkout submit error:", err);
      setErrorMessage("Could not connect to the academy server. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // -------------------------------------------------------------
  // Order Confirmation State
  // -------------------------------------------------------------
  if (orderSuccess) {
    const whatsappText = encodeURIComponent(
      `Hello Indradhonu Art Academy! I have placed an order #${orderSuccess} for student artwork. Please confirm dispatch details.`
    );

    return (
      <div className="min-h-screen bg-background px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card p-6 shadow-xl sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-green-100 text-green-600 sm:size-20">
              <CheckCircle2 className="size-10 sm:size-12" aria-hidden="true" />
            </div>

            <p className="mt-5 font-bangla text-base font-semibold text-secondary">
              শিল্পকর্ম অর্ডার নিশ্চিত হয়েছে
            </p>

            <h1 className="mt-1 font-serif text-2xl font-bold text-foreground sm:text-3xl">
              Thank You! Your Order is Confirmed
            </h1>

            <div className="mt-4 rounded-xl border border-border/80 bg-background/80 px-4 py-2 font-mono text-sm text-foreground">
              Order Reference: <strong className="text-primary font-bold">{orderSuccess}</strong>
            </div>

            <p className="mt-4 max-w-md text-sm text-muted-foreground leading-relaxed">
              We have received your order for authentic student artwork. Our Haltu studio team will
              carefully wrap and dispatch your piece with an official authenticity card.
            </p>

            <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={`https://wa.me/919674195051?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[oklch(0.55_0.15_150)] px-6 text-sm font-semibold text-white shadow-md transition hover:opacity-90"
              >
                <MessageCircle className="size-4" />
                Contact on WhatsApp
              </a>

              <Link
                href="/shop"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-semibold text-foreground transition hover:bg-muted"
              >
                Continue Browsing
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // Empty Cart State
  // -------------------------------------------------------------
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background px-4 py-16 text-center">
        <div className="mx-auto max-w-md">
          <h1 className="font-serif text-2xl font-bold text-foreground">Your Art Bag is Empty</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Please add an original painting or craft from our student shop before proceeding to
            checkout.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
          >
            <ArrowLeft className="size-4" />
            Return to Student Shop
          </Link>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // Active Checkout Form
  // -------------------------------------------------------------
  return (
    <div className="min-h-screen bg-background pb-16 pt-8 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Student Shop
          </Link>
          <span className="font-serif text-lg font-bold text-foreground">
            Indradhonu Art Academy
          </span>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Delivery & Customer Information Form */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              Collector &amp; Delivery Details
            </h2>
            <p className="mt-1 font-bangla text-xs text-secondary">
              ক্রেতার নাম ও যোগাযোগের ঠিকানা
            </p>

            {errorMessage && (
              <div className="mt-4 rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-xs font-medium text-destructive">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" id="checkout-form">
              <div>
                <label className="block text-xs font-semibold text-foreground">
                  Full Name / সংগ্রাহকের নাম *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sourav Mukherjee"
                  value={formData.customerName}
                  onChange={(e) =>
                    setFormData({ ...formData, customerName: e.target.value })
                  }
                  className="mt-1.5 h-11 w-full rounded-xl border border-border bg-card px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-foreground">
                    Phone Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.customerPhone}
                    onChange={(e) =>
                      setFormData({ ...formData, customerPhone: e.target.value })
                    }
                    className="mt-1.5 h-11 w-full rounded-xl border border-border bg-card px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="sourav@example.com"
                    value={formData.customerEmail}
                    onChange={(e) =>
                      setFormData({ ...formData, customerEmail: e.target.value })
                    }
                    className="mt-1.5 h-11 w-full rounded-xl border border-border bg-card px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground">
                  Street Address &amp; Flat / House No. *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="e.g. Flat 3B, Ramlal Bazar, Haltu Main Road"
                  value={formData.addressLine}
                  onChange={(e) =>
                    setFormData({ ...formData, addressLine: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-border bg-card p-3 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-foreground">City *</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="mt-1.5 h-11 w-full rounded-xl border border-border bg-card px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground">State *</label>
                  <input
                    type="text"
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="mt-1.5 h-11 w-full rounded-xl border border-border bg-card px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-semibold text-foreground">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="700078"
                    value={formData.pincode}
                    onChange={(e) =>
                      setFormData({ ...formData, pincode: e.target.value })
                    }
                    className="mt-1.5 h-11 w-full rounded-xl border border-border bg-card px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground">
                  Special Instructions / Framing Preference
                </label>
                <input
                  type="text"
                  placeholder="e.g. Please add teakwood glass frame if available"
                  value={formData.orderNotes}
                  onChange={(e) =>
                    setFormData({ ...formData, orderNotes: e.target.value })
                  }
                  className="mt-1.5 h-11 w-full rounded-xl border border-border bg-card px-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              {/* Payment Method Selector */}
              <div className="pt-4">
                <label className="block text-xs font-semibold text-foreground">
                  Payment Method / মূল্য পরিশোধ পদ্ধতি
                </label>
                <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition ${
                      paymentMethod === "COD"
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-border bg-card hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Truck className="size-5 text-primary" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          Cash on Delivery (COD)
                        </p>
                        <p className="text-[0.72rem] text-muted-foreground">
                          Pay upon safe studio doorstep delivery
                        </p>
                      </div>
                    </div>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={paymentMethod === "COD"}
                      onChange={() => setPaymentMethod("COD")}
                      className="size-4 text-primary"
                    />
                  </label>

                  <label
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition ${
                      paymentMethod === "ONLINE"
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-border bg-card hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="size-5 text-secondary" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          UPI / Card / NetBanking
                        </p>
                        <p className="text-[0.72rem] text-muted-foreground">
                          Secure online payment gateway
                        </p>
                      </div>
                    </div>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="ONLINE"
                      checked={paymentMethod === "ONLINE"}
                      onChange={() => setPaymentMethod("ONLINE")}
                      className="size-4 text-primary"
                    />
                  </label>
                </div>
              </div>
            </form>
          </div>

          {/* Right Column: Order Summary Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-foreground">
                Art Order Summary ({getTotalItems()} Items)
              </h3>

              <ul className="mt-4 divide-y divide-border/60">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
                      <Image
                        src={item.image || "/images/art-kalighat.png"}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        {item.slug ? (
                          <Link
                            href={`/shop/${item.slug}`}
                            className="font-serif text-sm font-semibold text-foreground line-clamp-1 hover:text-secondary transition"
                          >
                            {item.name}
                          </Link>
                        ) : (
                          <p className="font-serif text-sm font-semibold text-foreground line-clamp-1">
                            {item.name}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          Qty: {item.quantity} · {item.categoryName}
                        </p>
                      </div>
                      <p className="font-serif text-sm font-bold text-foreground">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-2 border-t border-border pt-4 text-xs">
                <div className="flex justify-between text-muted-foreground">
                  <span>Artwork Subtotal</span>
                  <span className="font-medium text-foreground">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Studio Packaging &amp; Shipping</span>
                  <span className="font-medium text-green-600">FREE</span>
                </div>
                <div className="flex justify-between border-t border-border pt-2 text-sm font-bold text-foreground">
                  <span>Total Payable</span>
                  <span className="font-serif text-lg text-primary">
                    ₹{grandTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                form="checkout-form"
                disabled={isSubmitting}
                className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  <>
                    <PackageCheck className="size-4" />
                    Confirm &amp; Place Order (₹{grandTotal.toLocaleString("en-IN")})
                  </>
                )}
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-[0.7rem] text-muted-foreground">
                <ShieldCheck className="size-3.5 text-primary" />
                <span>Handcrafted with authenticity card · Haltu, Kolkata</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
