import type { Metadata } from "next";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteHeader } from "@/components/site-header";
import { AcademyAboutPage } from "@/components/academy-about-page";

export const metadata: Metadata = {
  title: "About Us | Indradhonu Art Academy",
  description:
    "Meet Sudeshna Chakraborty and learn about Indradhonu Art Academy's welcoming approach to weekly art classes for children and adults in Kolkata and online.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pb-24 md:pb-0">
        <AcademyAboutPage />
      </main>
      <MobileActionBar />
    </>
  );
}
