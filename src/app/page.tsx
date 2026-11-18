import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero/hero";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { AffiliationsSection } from "@/components/affiliations-section";
import { PrincipalStorySection } from "@/components/principal-story-section";
import { CoursesSection } from "@/components/courses-section";
import { HowClassesWorkSection } from "@/components/how-classes-work-section";
import { StudentGallerySection } from "@/components/student-gallery-section";
import { StudentShopSection } from "@/components/student-shop-section";
import { ReviewsSection } from "@/components/reviews/reviews-section";
import { StudioVisitSection } from "@/components/studio-visit-section";
import { SiteFooter } from "@/components/site-footer";
import { getStoreCategories, getStoreProducts, getStoreReviews } from "@/lib/api/client";

export const instant = false;

export default async function Home() {
  const [products, categories, reviews] = await Promise.all([
    getStoreProducts(),
    getStoreCategories(),
    getStoreReviews(),
  ]);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <AffiliationsSection />
        <PrincipalStorySection />
        <CoursesSection />
        <HowClassesWorkSection />
        <StudentGallerySection />
        <StudentShopSection initialProducts={products} initialCategories={categories} />
        <ReviewsSection initialReviews={reviews} />
        <StudioVisitSection />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}
