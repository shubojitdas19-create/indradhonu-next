import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2">
        <a
          href={site.phoneHref}
          className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground"
        >
          <Phone className="size-5" aria-hidden="true" />
          <span className="sr-only">Call {site.phoneDisplay}</span>
        </a>
        <a
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-card text-[oklch(0.55_0.15_150)]"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          <span className="sr-only">Chat on WhatsApp</span>
        </a>
        <Link
          href="/#admissions"
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-primary text-[0.95rem] font-semibold text-primary-foreground shadow-md shadow-primary/20"
        >
          Enrol Now
          <span className="font-bangla text-sm font-normal text-primary-foreground/75">· ভর্তি হন</span>
        </Link>
      </div>
    </div>
  );
}
