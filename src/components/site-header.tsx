import Link from "next/link";
import { MapPin, Phone, ShoppingBag, Store } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { MobileMenu } from "@/components/mobile-menu";
import { navLinks, site } from "@/lib/site";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
    </svg>
  );
}

function UtilityBar() {
  return (
    <div className="bg-foreground text-background">
      <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4 text-[0.72rem] sm:px-6 sm:text-xs lg:px-8">
        <p className="flex min-w-0 items-center gap-2">
          <span className="relative flex size-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-gold" />
          </span>
          <span className="font-bangla text-[0.78rem] text-gold">ভর্তি চলছে</span>
          <span className="truncate text-background/80">
            <span className="hidden sm:inline">Admissions open — </span>Studio &amp; online classes
          </span>
        </p>
        <div className="flex shrink-0 items-center gap-4 text-background/80 sm:gap-5">
          <span className="hidden items-center gap-1.5 lg:flex">
            <MapPin className="size-3.5" aria-hidden="true" />
            {site.addressShort}
          </span>
          <a
            href={site.phoneHref}
            className="flex items-center gap-1.5 transition-colors hover:text-gold"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{site.phoneDisplay}</span>
            <span className="sr-only sm:hidden">Call {site.phoneDisplay}</span>
          </a>
          <a
            href={site.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 transition-colors hover:text-gold md:flex"
          >
            <FacebookIcon className="size-3.5" />
            Facebook
          </a>
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <>
      <UtilityBar />
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
        <div className="rainbow-rule h-[3px] w-full" aria-hidden="true" />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:h-[4.25rem] sm:px-6 lg:px-8">
          <BrandMark />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group relative block overflow-hidden rounded-full px-3.5 py-1.5 text-[0.92rem] font-medium text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-[160%]">
                      {link.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-full block text-center font-bangla text-secondary opacity-0 transition duration-300 ease-out group-hover:-translate-y-[155%] group-hover:opacity-100"
                    >
                      {link.bn}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <Link
              href="#shop"
              className="hidden items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3.5 py-1.5 text-xs font-medium text-secondary transition hover:-translate-y-0.5 hover:bg-secondary/15 sm:text-sm md:flex"
            >
              <Store className="size-4" aria-hidden="true" />
              Student Shop
            </Link>
            <Link
              href="#cart"
              aria-label="Cart, 0 items"
              className="relative flex size-10 items-center justify-center rounded-full text-foreground transition hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring sm:size-11"
            >
              <ShoppingBag className="size-5" aria-hidden="true" />
            </Link>
            <Link
              href="#admissions"
              className="hidden items-center rounded-full bg-primary px-4.5 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:text-sm sm:flex"
            >
              Enrol Now
            </Link>
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  );
}
