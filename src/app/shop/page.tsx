import type { Metadata } from "next";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteHeader } from "@/components/site-header";
import { StudentShopSection } from "@/components/student-shop-section";

export const metadata: Metadata = {
  title: "Student Art Shop Preview | Indradhonu Art Academy",
  description:
    "Browse illustrative student-art listings with demo prices and a temporary cart preview. No purchases or checkout are enabled.",
};

export default function ShopPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pb-24 md:pb-0">
        <StudentShopSection fullPage />
      </main>
      <MobileActionBar />
    </>
  );
}
