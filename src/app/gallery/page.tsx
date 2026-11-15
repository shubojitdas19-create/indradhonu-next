import type { Metadata } from "next";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteHeader } from "@/components/site-header";
import { GalleryPageContent } from "@/components/gallery-page-content";

export const metadata: Metadata = {
  title: "Student Gallery | Indradhonu Art Academy",
  description:
    "Explore a sample showcase of student-inspired art from Indradhonu Art Academy in Kolkata. Gallery visuals are illustrative and AI-generated.",
};

export default function GalleryPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pb-24 md:pb-0">
        <GalleryPageContent />
      </main>
      <MobileActionBar />
    </>
  );
}
