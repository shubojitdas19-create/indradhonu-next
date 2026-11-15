import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function BrandMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <span className="relative size-11 shrink-0 overflow-hidden rounded-full shadow-sm ring-1 ring-black/5 transition-transform duration-500 group-hover:rotate-[-8deg] md:size-12">
        <Image
          src="/images/logo2.png"
          alt=""
          fill
          sizes="48px"
          className="object-cover"
          loading="eager"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.45rem] tracking-tight md:text-[1.6rem] ${
            inverted ? "text-background" : "text-foreground"
          }`}
        >
          Indradhonu
        </span>
        <span
          className={`mt-1 font-bangla text-[0.72rem] md:text-xs ${
            inverted ? "text-background/70" : "text-muted-foreground"
          }`}
        >
          {site.nameBn}
        </span>
      </span>
      <span className="sr-only">{site.name} — home</span>
    </Link>
  );
}
