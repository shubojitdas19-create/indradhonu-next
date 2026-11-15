import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function PrincipalStorySection() {
  return (
    <section id="about" aria-labelledby="principal-story-title" className="scroll-mt-24 overflow-hidden bg-card/70">
      <div className="mx-auto max-w-7xl px-4 py-9 sm:py-12 md:px-8 lg:py-16">
        <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground sm:mb-7">
          <span className="size-2 rounded-full bg-secondary" aria-hidden="true" />
          Our story <span aria-hidden="true">·</span> আমাদের কথা
        </p>

        <div className="grid items-center gap-5 sm:gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12 lg:gap-16">
          <figure className="relative mx-auto aspect-[4/5] w-full max-w-32 overflow-hidden rounded-[1.5rem] bg-foreground shadow-[0_18px_42px_-24px_rgba(0,0,0,0.55)] sm:max-w-56 md:max-w-none">
            <Image
              src="/images/principal-sudeshna.png"
              alt="Sudeshna Chakraborty, principal of Indradhonu Art Academy"
              fill
              sizes="(min-width: 768px) 34vw, 128px"
              className="object-cover mix-blend-screen"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/90 to-transparent px-2 pb-2 pt-8 text-background sm:px-4 sm:pb-4 sm:pt-12">
              <p className="font-serif text-xs font-bold leading-tight sm:text-base">Sudeshna Chakraborty</p>
              <p className="mt-0.5 text-[10px] leading-tight text-background/75 sm:text-xs">Principal</p>
            </figcaption>
          </figure>

          <div className="max-w-2xl">
            <h2
              id="principal-story-title"
              className="text-balance font-serif text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              Art grows with a little guidance.
              <span className="mt-1 block font-bangla text-xl font-bold leading-snug text-primary sm:text-2xl lg:text-3xl">
                যত্নে গড়ে উঠুক সৃজনশীলতা।
              </span>
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground sm:mt-4 sm:text-base sm:leading-7">
              Principal Sudeshna Chakraborty welcomes children and adults to build confidence through art, practice, and creative exploration.
            </p>
            <Link
              href="/about"
              className="group mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:mt-5"
            >
              Discover our story
              <ArrowUpRight
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
