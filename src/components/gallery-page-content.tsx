import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { GalleryArtworkGrid } from "@/components/gallery-artwork-grid";
import { studentGalleryWorks } from "@/lib/student-artwork";

const formCount = new Set(studentGalleryWorks.map((work) => work.category)).size;

export function GalleryPageContent() {
  return (
    <>
      <section className="relative overflow-hidden gallery-hero">
        <div className="rainbow-rule h-1.5" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-5 sm:px-8 sm:pb-14 sm:pt-7 lg:pb-16">
          <nav aria-label="Breadcrumb" className="text-xs text-background/65">
            <Link className="transition hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold" href="/">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page" className="gallery-paper-text">Gallery</span>
          </nav>

          <div className="mt-8 grid items-end gap-8 sm:mt-12 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-12 lg:mt-16">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] gallery-accent-text sm:text-sm">
                Indradhonu Art Academy <span aria-hidden="true">·</span> Student showcase
              </p>
              <h1 className="mt-4 text-balance font-serif text-4xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
                Small works,
                <span className="block gallery-accent-text">big imaginations.</span>
              </h1>
              <p className="mt-3 font-bangla text-2xl font-semibold text-background/85 sm:mt-4 sm:text-3xl">
                ছোট্ট হাতে বড় কল্পনা।
              </p>
              <p className="mt-4 max-w-xl text-sm leading-6 text-background/75 sm:text-base sm:leading-7">
                A little gallery of colour, careful observation, and the joy of making something by hand.
              </p>
              <Link
                href="#gallery-collection"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-bold text-foreground transition hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                Explore the collection
                <ArrowDown className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <dl className="grid grid-cols-2 gap-5 border-t border-border/70 pt-4 sm:min-w-40 sm:grid-cols-1 sm:gap-6 sm:border-l sm:border-t-0 sm:pb-1 sm:pl-8 sm:pt-0">
              <div>
                <dd className="font-serif text-4xl font-bold leading-none gallery-paper-text sm:text-5xl">{String(studentGalleryWorks.length).padStart(2, "0")}</dd>
                <dt className="mt-2 text-xs font-medium text-background/65 sm:text-sm">curated artworks</dt>
              </div>
              <div>
                <dd className="font-serif text-4xl font-bold leading-none gallery-paper-text sm:text-5xl">{String(formCount).padStart(2, "0")}</dd>
                <dt className="mt-2 text-xs font-medium text-background/65 sm:text-sm">collections</dt>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section id="gallery-collection" aria-labelledby="gallery-collection-title" className="paper-grain scroll-mt-20 gallery-surface">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14 lg:py-16">
          <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">The collection</p>
              <h2 id="gallery-collection-title" className="mt-2 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl">
                Stories in every stroke.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-right">
              Browse paintings, drawings, and handmade pieces from our studio showcase.
            </p>
          </div>

          <GalleryArtworkGrid works={studentGalleryWorks} />

          <p className="mt-6 border-t border-border/25 pt-4 text-xs leading-5 text-muted-foreground">
            Indradhonu Studio Archive: All featured works represent studio classroom studies, outdoor landscape practices, and board-certified diploma portfolio projects from our Haltu atelier.
          </p>
        </div>
      </section>

      <section aria-labelledby="gallery-visit-title" className="gallery-surface px-4 pb-10 sm:px-8 sm:pb-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-[1.75rem] bg-muted px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-8">
          <div>
            <h2 id="gallery-visit-title" className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
              Your first masterpiece starts here.
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Come make something wonderful with us in Haltu, Kolkata.
            </p>
          </div>
          <Link
            href="/#courses"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Explore art classes
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
