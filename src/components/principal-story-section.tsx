import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, Compass, HeartHandshake, Palette, Sparkles } from "lucide-react";

export function PrincipalStorySection() {
  return (
    <section
      id="about"
      aria-labelledby="principal-story-title"
      className="paper-grain relative scroll-mt-24 overflow-hidden bg-card/50 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* ========================================================= */}
          {/* LEFT: Composite Visual Atelier Frame (5 cols on lg) */}
          {/* ========================================================= */}
          <div className="relative mx-auto w-full max-w-lg lg:col-span-5 lg:max-w-none">
            {/* Studio Photo in Arch / Gallery Frame */}
            <div className="relative overflow-hidden rounded-3xl border-2 border-border/80 bg-background p-3 shadow-xl sm:p-4">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl bg-muted">
                <Image
                  src="/images/hero-studio.png"
                  alt="Students and artists at work inside the Indradhonu Art Academy studio in Haltu"
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 70vw, 92vw"
                  className="object-cover object-center transition duration-700 hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent"
                  aria-hidden="true"
                />

                {/* Studio Location Pill */}
                <div className="absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-full bg-background/95 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-foreground shadow-sm backdrop-blur-xs">
                  <span className="size-2 rounded-full bg-gold animate-pulse" aria-hidden="true" />
                  The Haltu Studio · কলকাতা
                </div>
              </div>

              {/* Floating Principal Quote Card */}
              <div className="mt-3 rounded-2xl border border-border/80 bg-background/95 p-3.5 shadow-md backdrop-blur-sm sm:p-4">
                <div className="flex items-center gap-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-full border-2 border-gold/70 bg-foreground/10 shadow-xs sm:size-14">
                    <Image
                      src="/images/principal-sudeshna.png"
                      alt="Sudeshna Chakraborty, Founder and Principal"
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-sm font-bold text-foreground sm:text-base">
                      Sudeshna Chakraborty
                    </h3>
                    <p className="text-[0.72rem] font-medium text-secondary">
                      Founder &amp; Principal · ইন্দ্রধনু আর্ট অ্যাকাডেমি
                    </p>
                  </div>
                </div>
                <blockquote className="mt-2.5 border-t border-border/60 pt-2 font-serif text-xs italic leading-relaxed text-foreground/90 sm:text-sm">
                  &ldquo;Every confident artist begins with the courage to make a first mark. We teach students not just to copy, but to see.&rdquo;
                </blockquote>
              </div>
            </div>

            {/* Heritage Floating Seal (Desktop & Tablet) */}
            <div className="absolute -bottom-5 -right-3 hidden rounded-2xl border border-gold/40 bg-gold px-4 py-2.5 text-gold-foreground shadow-xl sm:flex sm:items-center sm:gap-2.5">
              <Sparkles className="size-5 shrink-0" aria-hidden="true" />
              <div>
                <span className="block font-serif text-sm font-bold leading-none">24+ Years</span>
                <span className="text-[0.65rem] font-medium opacity-90">Studio Legacy Since 2002</span>
              </div>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT: Narrative, 3 Pillars, and Stats (7 cols on lg) */}
          {/* ========================================================= */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            {/* Badge */}
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-secondary">
                <span className="size-2 rounded-full bg-secondary" aria-hidden="true" />
                Our Story &amp; Philosophy · আমাদের কথা ও সাধনা
              </p>

              <h2
                id="principal-story-title"
                className="mt-3.5 text-balance font-serif text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-[2.65rem]"
              >
                Where Passion Meets Patient Guidance
                <span className="mt-1 block font-bangla text-2xl font-bold leading-snug text-primary sm:text-3xl lg:text-[2.35rem]">
                  যত্ন, ধৈর্য আর কল্পনায় গড়ে উঠুক আপনার সৃজনশীল সত্ত্বা
                </span>
              </h2>

              <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-7">
                Founded in 2002 by eminent artist and educator <strong className="text-foreground">Sudeshna Chakraborty</strong>, Indradhonu Art Academy began in Haltu, South Kolkata, with a simple yet timeless belief: that true art education is not rigid imitation, but learning how to see light, form, and emotion with wonder.
              </p>
              <p className="mt-2.5 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-7">
                For over two decades, our studio has welcomed students of all generations—from 4-year-olds holding their first colour pastels to adult learners rediscovering their artistic voice.
              </p>
            </div>

            {/* 3 Core Pillars */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-border/80 bg-background/80 p-3.5 shadow-xs transition hover:border-gold/50 sm:p-4">
                <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Palette className="size-4.5" />
                </div>
                <h4 className="mt-3 font-serif text-sm font-bold text-foreground">
                  Solid Foundations
                </h4>
                <p className="font-bangla text-xs text-secondary font-medium">ভিত্তিগত শিক্ষা</p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Tonal shading, line confidence, and anatomical proportion before advancing to mixed mediums.
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-background/80 p-3.5 shadow-xs transition hover:border-gold/50 sm:p-4">
                <div className="flex size-9 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <Compass className="size-4.5" />
                </div>
                <h4 className="mt-3 font-serif text-sm font-bold text-foreground">
                  Bengal Heritage
                </h4>
                <p className="font-bangla text-xs text-secondary font-medium">বাংলার শিল্পকলা</p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Celebrating traditional Kalighat pat, folk scrolls, and indigenous earth pigments.
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-background/80 p-3.5 shadow-xs transition hover:border-gold/50 sm:p-4">
                <div className="flex size-9 items-center justify-center rounded-xl bg-gold/20 text-gold-foreground">
                  <Award className="size-4.5 text-primary" />
                </div>
                <h4 className="mt-3 font-serif text-sm font-bold text-foreground">
                  Board Certified
                </h4>
                <p className="font-bangla text-xs text-secondary font-medium">বোর্ড স্বীকৃতি</p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Structured curriculum affiliated with Calcutta Talent Search School &amp; Pracheen Kala Kendra.
                </p>
              </div>
            </div>

            {/* Impact Metrics Row */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border/80 bg-background/60 p-4 sm:grid-cols-4 sm:gap-4">
              <div>
                <p className="font-serif text-2xl font-bold text-foreground tabular-nums sm:text-3xl">2002</p>
                <p className="text-[0.7rem] font-semibold text-muted-foreground">Estd. in Haltu, Kolkata</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-secondary tabular-nums sm:text-3xl">24+</p>
                <p className="text-[0.7rem] font-semibold text-muted-foreground">Years Atelier Mentorship</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-primary tabular-nums sm:text-3xl">500+</p>
                <p className="text-[0.7rem] font-semibold text-muted-foreground">Alumni &amp; Active Learners</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-foreground tabular-nums sm:text-3xl">100%</p>
                <p className="text-[0.7rem] font-semibold text-muted-foreground">Small-batch Attention</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/about"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-gold hover:text-gold-foreground hover:-translate-y-0.5 active:scale-98"
              >
                Discover Our Full Journey
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="#courses"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-bold text-foreground transition hover:border-gold hover:text-gold active:scale-98"
              >
                <HeartHandshake className="size-4 text-secondary" />
                Explore Class Admissions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
