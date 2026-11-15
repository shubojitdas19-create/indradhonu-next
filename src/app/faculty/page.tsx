import type { Metadata } from "next";
import { FacultyPageContent } from "@/components/faculty-page-content";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Our Faculty | Indradhonu Art Academy",
  description:
    "Meet the educators and creative guides of Indradhonu Art Academy in Haltu, Kolkata. Explore teaching approaches and art specialties.",
};

export default function FacultyPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <FacultyPageContent />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
