import Image from "next/image";
import type { StudentGalleryCategory, StudentGalleryWork } from "@/lib/student-artwork";

type GalleryArtworkGridProps = {
  works: readonly StudentGalleryWork[];
};

const groups: { id: StudentGalleryCategory; label: string }[] = [
  { id: "painting", label: "Paintings" },
  { id: "drawing", label: "Drawings" },
  { id: "mixed-media", label: "Mixed media" },
];

export function GalleryArtworkGrid({ works }: GalleryArtworkGridProps) {
  const artworkGroups = groups.map((group) => ({
    ...group,
    works: works.filter((work) => work.category === group.id),
  }));

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 border-y border-border/50 py-4 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Jump to artwork by art form" className="flex max-w-full gap-x-5 gap-y-2 overflow-x-auto">
          <a href="#gallery-artworks" className="shrink-0 text-sm font-semibold text-foreground underline decoration-primary/50 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            All works <span className="ml-1 font-normal text-muted-foreground">{works.length}</span>
          </a>
          {artworkGroups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="shrink-0 text-sm font-medium text-muted-foreground transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {group.label} <span className="ml-1 text-muted-foreground/75">{group.works.length}</span>
            </a>
          ))}
        </nav>
        <p className="shrink-0 text-xs uppercase tracking-[0.12em] text-muted-foreground">
          {works.length} works <span aria-hidden="true">·</span> {artworkGroups.length} disciplines
        </p>
      </div>

      <div id="gallery-artworks" className="space-y-10 scroll-mt-24 sm:space-y-14">
        {artworkGroups.map((group, groupIndex) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24">
            <div className="mb-4 flex items-end justify-between gap-4 sm:mb-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary sm:text-xs">
                  Art form {String(groupIndex + 1).padStart(2, "0")}
                </p>
                <h3 id={`${group.id}-title`} className="mt-1 font-serif text-2xl font-bold text-foreground sm:text-3xl">
                  {group.label}
                </h3>
              </div>
              <p className="pb-1 text-xs text-muted-foreground sm:text-sm">
                {group.works.length} {group.works.length === 1 ? "piece" : "pieces"}
              </p>
            </div>

            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 xl:grid-cols-4">
              {group.works.map((work) => {
                const index = works.findIndex((item) => item.id === work.id);

                return (
                  <li key={work.id} className="group min-w-0">
                    <figure>
                      <div className="gallery-art-mat relative aspect-[0.82/1] overflow-hidden p-2.5 sm:aspect-[0.92/1] sm:p-4">
                        <div className="relative h-full w-full border border-border/35 bg-background/70 p-1.5 sm:p-2">
                          <Image
                            src={work.image}
                            alt={work.imageAlt}
                            fill
                            loading={index === 0 ? "eager" : "lazy"}
                            sizes="(min-width: 1280px) 25vw, (min-width: 640px) 33vw, 50vw"
                            className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                          />
                        </div>
                      </div>
                      <figcaption className="flex items-start justify-between gap-2 border-b border-border/50 py-3 sm:py-4">
                        <div className="min-w-0">
                          <h4 className="font-serif text-base font-semibold leading-snug text-foreground sm:text-lg">{work.title}</h4>
                          <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">{work.studentName}</p>
                        </div>
                        <p className="max-w-[42%] shrink-0 pt-1 text-right text-[10px] leading-4 text-muted-foreground sm:text-xs">{work.medium}</p>
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
