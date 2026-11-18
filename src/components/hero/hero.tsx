import Link from "next/link";
import { ArrowRight, Store } from "lucide-react";
import { HeroGallery } from "@/components/hero/hero-gallery";
import { HeroFacts } from "@/components/hero/hero-facts";
import { CourseMarquee } from "@/components/hero/course-marquee";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="paper-grain relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-20 -z-10 size-[36rem] rounded-full bg-gold/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 -z-10 size-[28rem] rounded-full bg-secondary/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-12 pt-8 sm:pt-12 md:px-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-16 lg:pt-16">
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/70 py-1.5 pl-1.5 pr-4 text-xs font-medium text-muted-foreground">
            <span className="rounded-full bg-foreground px-2.5 py-1 font-bangla text-[0.75rem] text-gold">
              ভর্তি চলছে
            </span>
            Admissions open for 2026–27
          </p>

          <p className="mt-7 font-bangla text-[1.6rem] font-medium leading-snug text-secondary sm:text-3xl">
            রঙে রঙে গড়ি স্বপ্ন
          </p>

          <h1
            id="hero-title"
            className="mt-2 text-balance text-[clamp(2.6rem,10.5vw,5.4rem)] leading-[1.06] tracking-[-0.01em] text-foreground"
          >
            <span className="sr-only">Indradhonu Art Academy — </span>
            Where every <em className="font-normal italic">stroke</em> finds its{" "}
            <em className="rainbow-text font-normal italic">colour.</em>
          </h1>

          <p className="mt-6 max-w-lg text-pretty text-base leading-[1.75] text-muted-foreground sm:text-[1.075rem]">
            A Kolkata art academy guiding students from their first pencil line to board-certified
            work. Learn under eminent artist{" "}
            <span className="font-semibold text-foreground">Sudeshna Chakraborty</span>, in our Haltu
            studio or live online.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#admissions"
              className="group flex h-14 items-center justify-between gap-4 rounded-full bg-primary pl-7 pr-2 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25 sm:justify-center"
            >
              <span>
                Enrol for Classes
                <span className="ml-2 font-bangla text-sm font-normal text-primary-foreground/70">ভর্তি হন</span>
              </span>
              <span className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/15 transition group-hover:bg-gold group-hover:text-gold-foreground">
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
            <Link
              href="#shop"
              className="flex h-14 items-center justify-center gap-2 rounded-full border border-foreground/15 bg-card/70 px-7 text-base font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-card"
            >
              <Store className="size-4 text-secondary" aria-hidden="true" />
              Shop Student Art
            </Link>
          </div>

          <div className="mt-10 flex flex-col gap-1.5 border-l-2 border-gold pl-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Affiliated with <span className="font-semibold text-foreground">Calcutta Talent Search School</span>
            </p>
            <p>
              Attached with <span className="font-semibold text-foreground">Pracheen Kala Kendra</span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <HeroGallery />
        </div>
      </div>

      <div className="pb-12 lg:pb-16">
        <HeroFacts />
      </div>

      <CourseMarquee />
    </section>
  );
}
