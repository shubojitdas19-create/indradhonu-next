import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Secure Checkout — Complete Artwork Acquisition",
  description: "Secure order placement and studio packaging confirmation for original student artwork.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
