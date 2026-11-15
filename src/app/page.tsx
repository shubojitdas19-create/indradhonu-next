import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero/hero";
import { MobileActionBar } from "@/components/mobile-action-bar";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 pb-24 md:pb-0">
        <Hero />
      </main>
      <MobileActionBar />
    </>
  );
}
