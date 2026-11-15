import Image from "next/image";
import { RotatingBadge } from "@/components/hero/rotating-badge";

function ArtTile({
  src,
  alt,
  en,
  bn,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  en: string;
  bn: string;
  sizes: string;
  className?: string;
}) {
  return (
    <figure
      className={`group relative flex-1 overflow-hidden rounded-xl bg-muted shadow-md shadow-foreground/5 ring-1 ring-foreground/5 sm:rounded-2xl sm:shadow-lg sm:shadow-foreground/10 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
      />
      <figcaption className="absolute bottom-1.5 left-1.5 flex flex-col rounded-lg bg-background/92 px-2 py-1 leading-tight shadow-xs backdrop-blur-sm sm:bottom-2.5 sm:left-2.5 sm:rounded-xl sm:px-3 sm:py-1.5">
        <span className="font-bangla text-xs font-medium text-secondary sm:text-sm lg:text-base">
          {bn}
        </span>
        <span className="text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-foreground/70 sm:text-[0.65rem] sm:tracking-[0.14em]">
          {en}
        </span>
      </figcaption>
    </figure>
  );
}

export function HeroGallery() {
  return (
    <div className="relative mx-auto w-full max-w-[390px] sm:max-w-[450px] lg:max-w-[480px] xl:max-w-[520px]">
      <div className="flex gap-2.5 sm:gap-3.5 lg:gap-4">
        {/* Main Arch Frame */}
        <div className="relative w-[57%] shrink-0 overflow-hidden px-[14px] pt-[14px] sm:px-[22px] sm:pt-[22px] lg:px-[24px] lg:pt-[24px]">
          <figure className="rainbow-halo relative aspect-[3/4.3] overflow-hidden rounded-t-full border-3 sm:border-4 border-background bg-muted [--halo:2.5px] sm:[--halo:3.5px] lg:[--halo:4px]">
            <Image
              src="/images/hero-studio.png"
              alt="A young student painting a watercolour landscape in the Indradhonu studio, classmates working behind her"
              fill
              sizes="(min-width: 1024px) 20rem, (min-width: 640px) 16rem, 50vw"
              className="object-cover"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/85 via-foreground/30 to-transparent px-3 pb-3 pt-12 text-background sm:px-4 sm:pb-4 sm:pt-16">
              <span className="block font-bangla text-xs text-gold sm:text-sm lg:text-base">
                আমাদের স্টুডিও
              </span>
              <span className="mt-0.5 block text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-background/85 sm:text-xs">
                The Haltu Studio
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Side Stacked Student Masterpieces */}
        <div className="flex min-w-0 flex-1 flex-col gap-2.5 pt-8 sm:gap-3.5 sm:pt-12 lg:gap-4 lg:pt-14">
          <ArtTile
            src="/images/art-kalighat.png"
            alt="Kalighat pat style painting of a Bengali woman in a red-bordered white saree holding a lotus"
            en="Kalighat Pat"
            bn="কালীঘাট পট"
            sizes="(min-width: 1024px) 13rem, (min-width: 640px) 10rem, 36vw"
          />
          <ArtTile
            src="/images/art-watercolour.png"
            alt="Watercolour painting of a country boat on a Bengal river at dusk, pinned on the studio wall"
            en="Water Colour"
            bn="জলরং"
            sizes="(min-width: 1024px) 13rem, (min-width: 640px) 10rem, 36vw"
          />
        </div>
      </div>

      {/* Rotating Heritage Stamp Badge */}
      <div className="absolute -left-1 -top-2 size-[4.25rem] sm:-left-3 sm:-top-3 sm:size-24 md:size-26 lg:-left-6 lg:-top-4 lg:size-28 xl:size-32">
        <RotatingBadge />
      </div>
    </div>
  );
}
