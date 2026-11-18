import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";

const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;

export function StudioVisitSection() {
  return (
    <section id="studio-visit" aria-labelledby="studio-visit-title" className="relative scroll-mt-24 overflow-hidden bg-muted">
      <div className="rainbow-rule h-1.5" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-5 px-4 pb-6 pt-10 sm:gap-8 sm:px-8 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-20">
        <div className="relative order-2 min-h-[19rem] overflow-hidden rounded-[1.5rem] sm:min-h-[25rem] lg:order-1">
          <Image
            src="/images/hero-studio.png"
            alt="Students painting together in the warm, creative atmosphere of an art studio"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <span className="absolute bottom-4 left-4 rounded-full border border-white/40 bg-background/90 px-4 py-2 text-xs font-semibold text-foreground backdrop-blur sm:bottom-6 sm:left-6 sm:text-sm">
            A little room for big ideas
          </span>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary sm:text-sm">Come see us · Haltu, Kolkata</p>
          <h2 id="studio-visit-title" className="mt-3 max-w-xl font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Make a little space for creativity.
          </h2>
          <p className="mt-3 font-bangla text-xl font-semibold text-secondary sm:text-2xl">রঙে, রেখায়, আনন্দে</p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
            Step into our neighbourhood studio, meet the academy, and find the right class for your young artist or yourself. Located near Ramlal Bazar in Haltu, easily accessible from Kasba, Jadavpur, Garfa, and Dhakuria across South Kolkata.
          </p>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-border/70 bg-background/70 p-4 transition hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <MapPin className="mt-0.5 size-5 shrink-0 text-secondary" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">Find the studio</span>
              <span className="mt-1 block text-sm font-semibold leading-5 text-foreground">{site.address}</span>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-primary">Get directions <ArrowUpRight className="size-3.5" aria-hidden="true" /></span>
            </span>
          </a>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <Phone className="size-4" aria-hidden="true" /> Call {site.phoneDisplay}
            </a>
            <Link href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-bold text-foreground transition hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <MessageCircle className="size-4" aria-hidden="true" /> Ask us on WhatsApp
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
