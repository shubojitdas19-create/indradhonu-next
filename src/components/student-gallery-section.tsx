import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { studentGalleryWorks } from "@/lib/student-artwork";

type StudentGallerySectionProps = {
  fullPage?: boolean;
};

export function StudentGallerySection({ fullPage = false }: StudentGallerySectionProps) {
  const works = fullPage ? studentGalleryWorks : studentGalleryWorks.slice(0, 3);
  const titleId = fullPage ? "full-gallery-title" : "gallery-title";

  return (
    <section
      id={fullPage ? "full-gallery" : "gallery"}
      aria-labelledby={titleId}
      className="paper-grain relative scroll-mt-24 overflow-hidden bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 md:px-8 lg:py-16">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
              <span className="size-2 rounded-full bg-secondary" aria-hidden="true" />
              From the studio <span aria-hidden="true">·</span> স্টুডিও থেকে
            </p>
            <h2
              id={titleId}
              className="mt-4 text-balance font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              Student gallery
              <span className="mt-1 block font-bangla text-3xl font-bold leading-snug text-primary sm:text-4xl lg:text-[2.75rem]">
                শিক্ষার্থীদের কাজ
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              A little colour, curiosity, and practice from our young and adult learners.
            </p>
          </div>
          {fullPage ? (
            <Link
              href="/shop"
              className="inline-flex min-h-10 items-center gap-2 self-start rounded-full border border-border bg-card px-4 py-2 text-sm font-bold text-foreground transition hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:self-auto"
            >
              Visit the art shop
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <ul className="mt-7 grid grid-cols-2 items-start gap-3 sm:mt-9 sm:gap-5 md:grid-cols-4">
          {works.map((work, index) => (
            <li
              key={work.id}
              className={`group relative overflow-hidden rounded-[1.35rem] bg-muted shadow-sm ${
                index === 0
                  ? "col-span-2 aspect-[1.4/1] md:aspect-[1.25/1]"
                  : "aspect-[0.88/1] md:aspect-[0.86/1]"
              }`}
            >
              <figure className="absolute inset-0">
                <Image
                  src={work.image}
                  alt={work.imageAlt}
                  fill
                  sizes={index === 0 ? "(min-width: 768px) 50vw, 92vw" : "(min-width: 768px) 25vw, 46vw"}
                  className={`object-cover transition duration-700 ease-out group-hover:scale-105 ${
                    work.category === "student-showcase" ? "object-top" : "object-center"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-foreground/95 via-foreground/55 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-3.5 text-background sm:p-5">
                  <span className="font-serif text-lg font-bold leading-tight sm:text-xl">{work.title}</span>
                  <span className="mt-1 block text-xs font-medium text-background/80 sm:text-sm">{work.medium}</span>
                </figcaption>
              </figure>
            </li>
          ))}

          
        </ul>

        {!fullPage ? (
          <div className="mt-7 flex justify-center sm:mt-9">
            <Link
              href="/gallery"
              className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground shadow-sm transition hover:border-primary/40 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Explore all {studentGalleryWorks.length} gallery works
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
          </div>
        ) : null}

        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Original classroom studies, outdoor landscape sketches, and board examination artwork created by Indradhonu Art Academy students.
        </p>
      </div>
    </section>
  );
}
