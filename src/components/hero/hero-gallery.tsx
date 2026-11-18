import Image from "next/image";
import Link from "next/link";
import { RotatingBadge } from "@/components/hero/rotating-badge";

function ArtTile({
  src,
  alt,
  en,
  bn,
  sizes,
  href,
  className = "",
}: {
  src: string;
  alt: string;
  en: string;
  bn: string;
  sizes: string;
  href?: string;
  className?: string;
}) {
  const content = (
    <figure
      className={`group relative flex-1 overflow-hidden rounded-2xl bg-muted shadow-lg shadow-foreground/10 ring-1 ring-foreground/5 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
      />
      <figcaption className="absolute bottom-2 left-2 flex flex-col rounded-xl bg-background/92 px-3 py-1.5 leading-tight shadow-sm backdrop-blur-sm sm:bottom-3 sm:left-3 sm:px-3.5 sm:py-2">
        <span className="font-bangla text-sm font-medium text-secondary sm:text-base">{bn}</span>
        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-foreground/70 sm:text-[0.68rem]">
          {en}
        </span>
      </figcaption>
    </figure>
  );

  if (href) {
    return (
      <Link href={href} className="flex-1 flex flex-col transition hover:-translate-y-0.5">
        {content}
      </Link>
    );
  }

  return content;
}

export function HeroGallery() {
  return (
    <div className="relative">
      <div className="flex gap-3 sm:gap-4">
        <div className="relative w-[58%] shrink-0 overflow-hidden px-[21px] pt-[21px] sm:px-[28px] sm:pt-[28px]">
          <figure className="rainbow-halo relative aspect-[3/4.4] overflow-hidden rounded-t-full border-4 border-background bg-muted [--halo:3px] sm:[--halo:4px]">
            <Image
              src="/images/hero-studio.png"
              alt="A young student painting a watercolour landscape in the Indradhonu studio, classmates working behind her"
              fill
              sizes="(min-width: 1024px) 22rem, 55vw"
              className="object-cover"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent px-4 pb-4 pt-16 text-background">
              <span className="block font-bangla text-sm text-gold sm:text-base">আমাদের স্টুডিও</span>
              <span className="mt-0.5 block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-background/85 sm:text-xs">
                The Haltu Studio
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3 pt-10 sm:gap-4 sm:pt-16">
          <ArtTile
            src="/images/art-kalighat.png"
            alt="Kalighat pat style painting of a Bengali woman in a red-bordered white saree holding a lotus"
            en="Kalighat Pat"
            bn="কালীঘাট পট"
            sizes="(min-width: 1024px) 14rem, 38vw"
            href="/shop/goddess-with-lotus-kalighat-pat"
          />
          <ArtTile
            src="/images/art-watercolour.png"
            alt="Watercolour painting of a country boat on a Bengal river at dusk, pinned on the studio wall"
            en="Water Colour"
            bn="জলরং"
            sizes="(min-width: 1024px) 14rem, 38vw"
            href="/shop/bengal-river-at-dusk"
          />
        </div>
      </div>

      <div className="absolute -left-1 -top-3 size-[5.25rem] sm:-left-4 sm:-top-4 sm:size-28 lg:-left-8 lg:size-32">
        <RotatingBadge />
      </div>
    </div>
  );
}
