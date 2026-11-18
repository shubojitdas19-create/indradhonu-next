import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { navLinks, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="rainbow-rule h-1.5" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-9 px-4 py-10 sm:px-8 sm:py-12 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:gap-12">
        <div>
          <BrandMark inverted />
          <p className="mt-4 max-w-sm text-sm leading-6 text-background/70">
            A welcoming fine arts academy in Haltu, South Kolkata since 2002. Guiding students in sketch, watercolour, canvas painting, and Bengal folk art.
          </p>
          <p className="mt-2 text-xs text-background/50">
            Affiliated with Calcutta Talent Search School · Attached to Pracheen Kala Kendra
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-2">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="inline-flex min-h-9 items-center gap-1 text-sm text-background/80 transition hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
              {link.label}<ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          ))}
          <Link href="/shop" className="inline-flex min-h-9 items-center gap-1 text-sm text-background/80 transition hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
            Student shop<ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </nav>

        <div className="space-y-3 border-t border-background/15 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 text-sm leading-5 text-background/80 transition hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{site.address}</span>
          </a>
          <a href={site.phoneHref} className="flex min-h-9 items-center gap-2.5 text-sm text-background/80 transition hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
            <Phone className="size-4" aria-hidden="true" />{site.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="border-t border-background/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 pb-28 pt-4 text-xs text-background/55 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-4">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>{site.nameBn}</p>
        </div>
      </div>
    </footer>
  );
}
