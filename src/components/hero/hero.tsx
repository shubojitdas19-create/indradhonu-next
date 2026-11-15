import Link from "next/link";
import { ArrowRight, Store } from "lucide-react";
import { HeroGallery } from "@/components/hero/hero-gallery";
import { AtelierShowcase } from "@/components/hero/atelier-showcase";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="paper-grain relative isolate overflow-hidden pb-8 pt-4 sm:pb-10 sm:pt-6 lg:pb-10 lg:pt-6 xl:pt-8"
    >
      {/* Background Ambient Art Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-20 -z-10 size-[32rem] rounded-full bg-gold/15 blur-3xl lg:size-[38rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 -z-10 size-[26rem] rounded-full bg-secondary/10 blur-3xl lg:size-[32rem]"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main 2-Column Hero Grid */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left Column: Copy, CTAs, and Studio Affiliation */}
          <div className="flex flex-col justify-center lg:col-span-7">
            {/* Admissions Open Announcement Badge */}
            <div className="flex items-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/80 py-1 pl-1.5 pr-3.5 text-xs font-medium text-muted-foreground shadow-xs">
                <span className="rounded-full bg-foreground px-2 py-0.5 font-bangla text-[0.72rem] text-gold">
                  ভর্তি চলছে
                </span>
                <span>Admissions open for 2026–27</span>
              </p>
            </div>

            {/* Bengali Art Tagline */}
            <p className="mt-2.5 font-bangla text-lg font-medium leading-snug text-secondary sm:mt-3 sm:text-xl lg:text-2xl">
              রঙে রঙে গড়ি স্বপ্ন
            </p>

            {/* Main Headline */}
            <h1
              id="hero-title"
              className="mt-1 text-balance font-serif text-3xl font-medium leading-[1.08] tracking-[-0.015em] text-foreground sm:text-4xl md:text-5xl lg:text-[2.85rem] xl:text-[3.5rem]"
            >
              Where every <em className="font-normal italic">stroke</em> finds its{" "}
              <em className="rainbow-text font-normal italic">colour.</em>
            </h1>

            {/* Atelier Mission Description */}
            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:mt-3.5 sm:text-[0.98rem] lg:text-base">
              A Kolkata art academy guiding students from their first pencil line to board-certified
              work. Learn under eminent artist{" "}
              <span className="font-semibold text-foreground">Sudeshna Chakraborty</span>, in our Haltu
              studio or live online.
            </p>

            {/* Action Buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3">
              <Link
                href="#admissions"
                className="group flex h-11 items-center justify-between gap-3 rounded-full bg-primary pl-5 pr-1.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 sm:h-12 sm:pl-6 sm:pr-2 sm:text-[0.95rem]"
              >
                <span>
                  Enrol for Classes
                  <span className="ml-2 font-bangla text-xs font-normal text-primary-foreground/75 sm:text-sm">
                    ভর্তি হন
                  </span>
                </span>
                <span className="flex size-8 items-center justify-center rounded-full bg-primary-foreground/15 transition group-hover:bg-gold group-hover:text-gold-foreground sm:size-9">
                  <ArrowRight className="size-3.5 sm:size-4" aria-hidden="true" />
                </span>
              </Link>

              <Link
                href="#shop"
                className="flex h-11 items-center justify-center gap-2 rounded-full border border-foreground/15 bg-card/75 px-5 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-card sm:h-12 sm:px-6 sm:text-[0.95rem]"
              >
                <Store className="size-4 text-secondary" aria-hidden="true" />
                Shop Student Art
              </Link>
            </div>

            {/* Authentic Fine-Art Affiliation Trust Note */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-l-2 border-gold/80 pl-3 py-0.5 text-xs text-muted-foreground sm:mt-5">
              <span>
                Affiliated with <strong className="font-semibold text-foreground">Calcutta Talent Search School</strong>
              </span>
              <span className="hidden sm:inline text-gold">·</span>
              <span>
                Attached with <strong className="font-semibold text-foreground">Pracheen Kala Kendra</strong>
              </span>
            </div>
          </div>

          {/* Right Column: Arched Rainbow Gallery Showcase */}
          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
            <HeroGallery />
          </div>
        </div>

        {/* Unified Atelier Showcase: Provenance Highlights + Disciplines Palette */}
        <div className="mt-6 sm:mt-8">
          <AtelierShowcase />
        </div>
      </div>
    </section>
  );
}
