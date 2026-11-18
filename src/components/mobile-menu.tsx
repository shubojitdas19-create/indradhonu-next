"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, Menu, MessageCircle, Phone, Store, X } from "lucide-react";
import { navLinks, site } from "@/lib/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const trigger = triggerRef.current;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:bg-muted lg:hidden"
      >
        <Menu className="size-5" aria-hidden="true" />
        <span className="sr-only">Open menu</span>
      </button>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
        className="fixed inset-0 z-50 lg:hidden"
      >
        <div className="flex h-dvh flex-col overflow-y-auto bg-foreground text-background animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="rainbow-rule h-[3px] w-full shrink-0" aria-hidden="true" />
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between px-4">
            <p className="flex flex-col leading-none">
              <span className="font-serif text-2xl">Indradhonu</span>
              <span className="mt-1 font-bangla text-xs text-background/60">{site.nameBn}</span>
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="flex size-11 items-center justify-center rounded-full border border-background/20 transition hover:bg-background/10"
            >
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Mobile" className="px-4 pt-4">
            <ul className="divide-y divide-background/10 border-y border-background/10">
              {navLinks.map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    className="group flex items-center justify-between py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="w-6 font-mono text-xs text-background/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-serif text-[2.1rem] leading-none">{link.label}</span>
                    </span>
                    <span className="font-bangla text-sm text-gold">{link.bn}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/shop"
                  onClick={close}
                  className="flex items-center justify-between py-4 text-secondary"
                >
                  <span className="flex items-baseline gap-4">
                    <Store className="size-4 w-6 self-center" aria-hidden="true" />
                    <span className="font-serif text-[2.1rem] italic leading-none">Student Shop</span>
                  </span>
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>

          <div className="mt-auto space-y-4 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-8">
            <Link
              href="/#admissions"
              onClick={close}
              className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-gold text-base font-semibold text-gold-foreground"
            >
              Enrol Now
              <span className="font-bangla text-sm font-normal">· ভর্তি হন</span>
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={site.phoneHref}
                className="flex h-12 items-center justify-center gap-2 rounded-full border border-background/20 text-sm font-medium"
              >
                <Phone className="size-4" aria-hidden="true" />
                Call
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-center gap-2 rounded-full border border-background/20 text-sm font-medium"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
            <p className="flex gap-2 text-xs leading-relaxed text-background/60">
              <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
              {site.address}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
