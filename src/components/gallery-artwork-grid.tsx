"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { StudentGalleryCategory, StudentGalleryWork } from "@/lib/student-artwork";

type GalleryArtworkGridProps = {
  works: readonly StudentGalleryWork[];
};

const groups: { id: StudentGalleryCategory; label: string; bn: string }[] = [
  { id: "student-showcase", label: "Student Showcase", bn: "শিক্ষার্থীদের কাজ" },
  { id: "studio-works", label: "Studio Masterworks & Studies", bn: "স্টুডিও চিত্রকর্ম" },
];

export function GalleryArtworkGrid({ works }: GalleryArtworkGridProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | StudentGalleryCategory>("all");
  const [lightboxWork, setLightboxWork] = useState<StudentGalleryWork | null>(null);

  const visibleWorks = useMemo(() => {
    if (activeFilter === "all") return works;
    return works.filter((w) => w.category === activeFilter);
  }, [works, activeFilter]);

  const artworkGroups = useMemo(() => {
    const activeGroups =
      activeFilter === "all" ? groups : groups.filter((g) => g.id === activeFilter);
    return activeGroups.map((group) => ({
      ...group,
      works: visibleWorks.filter((work) => work.category === group.id),
    }));
  }, [activeFilter, visibleWorks]);

  useEffect(() => {
    if (!lightboxWork) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxWork(null);
      } else if (e.key === "ArrowRight") {
        const idx = works.findIndex((w) => w.id === lightboxWork.id);
        setLightboxWork(works[(idx + 1) % works.length]);
      } else if (e.key === "ArrowLeft") {
        const idx = works.findIndex((w) => w.id === lightboxWork.id);
        setLightboxWork(works[(idx - 1 + works.length) % works.length]);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxWork, works]);

  const navigateLightbox = (dir: 1 | -1) => {
    if (!lightboxWork) return;
    const idx = works.findIndex((w) => w.id === lightboxWork.id);
    setLightboxWork(works[(idx + dir + works.length) % works.length]);
  };

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 border-y border-border/50 py-4 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filter gallery by collection" className="flex max-w-full flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === "all"}
            onClick={() => setActiveFilter("all")}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition sm:text-sm ${
              activeFilter === "all"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "border border-border bg-background/70 text-muted-foreground hover:text-foreground"
            }`}
          >
            All works <span className="opacity-80">({works.length})</span>
          </button>
          {groups.map((group) => {
            const count = works.filter((w) => w.category === group.id).length;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === group.id}
                onClick={() => setActiveFilter(group.id)}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition sm:text-sm ${
                  activeFilter === group.id
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "border border-border bg-background/70 text-muted-foreground hover:text-foreground"
                }`}
              >
                {group.label} <span className="opacity-80">({count})</span>
              </button>
            );
          })}
        </div>
        <p className="shrink-0 text-xs uppercase tracking-[0.12em] text-muted-foreground">
          {visibleWorks.length} works displayed <span aria-hidden="true">·</span> Click any piece to zoom
        </p>
      </div>

      <div id="gallery-artworks" className="space-y-10 scroll-mt-24 sm:space-y-14">
        {artworkGroups.map((group, groupIndex) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24">
            <div className="mb-4 flex items-end justify-between gap-4 sm:mb-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary sm:text-xs">
                  Collection {String(groupIndex + 1).padStart(2, "0")} <span className="font-bangla">· {group.bn}</span>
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
              {group.works.map((work, idxInGroup) => (
                <li key={work.id} className="group min-w-0">
                  <figure>
                    <button
                      type="button"
                      onClick={() => setLightboxWork(work)}
                      className="gallery-art-mat relative block aspect-[0.8/1] w-full overflow-hidden rounded-lg p-2.5 text-left transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:aspect-[0.84/1] sm:p-3.5"
                      aria-label={`View full size: ${work.title}`}
                    >
                      <div className="relative h-full w-full overflow-hidden border border-border/35 bg-background/80 p-1">
                        <Image
                          src={work.image}
                          alt={work.imageAlt}
                          fill
                          loading={groupIndex === 0 && idxInGroup < 4 ? "eager" : "lazy"}
                          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 33vw, 50vw"
                          className="object-contain p-0.5 transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-2 right-2 flex size-8 items-center justify-center rounded-full bg-foreground/75 text-background opacity-0 shadow-xs backdrop-blur-xs transition group-hover:opacity-100"
                        >
                          <Maximize2 className="size-3.5" />
                        </span>
                      </div>
                    </button>
                    <figcaption className="flex items-start justify-between gap-2 border-b border-border/50 py-3 sm:py-4">
                      <div className="min-w-0">
                        <h4 className="font-serif text-sm font-semibold leading-snug text-foreground sm:text-base line-clamp-1">
                          {work.title}
                        </h4>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground line-clamp-1">
                          {work.studentName}
                        </p>
                      </div>
                      <p className="max-w-[44%] shrink-0 pt-0.5 text-right text-[10px] leading-4 text-muted-foreground sm:text-xs line-clamp-2">
                        {work.medium}
                      </p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* High-Resolution Lightbox Modal */}
      {lightboxWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxWork.title}
          onClick={() => setLightboxWork(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
        >
          <button
            type="button"
            onClick={() => setLightboxWork(null)}
            aria-label="Close artwork preview"
            className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <X className="size-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox(-1);
            }}
            aria-label="Previous artwork"
            className="absolute left-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:left-6"
          >
            <ChevronLeft className="size-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigateLightbox(1);
            }}
            aria-label="Next artwork"
            className="absolute right-3 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 sm:right-6"
          >
            <ChevronRight className="size-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col items-center gap-3 overflow-hidden rounded-2xl bg-card p-3 shadow-2xl sm:p-5"
          >
            <div className="relative h-[68dvh] w-full overflow-hidden rounded-xl bg-muted/40">
              <Image
                src={lightboxWork.image}
                alt={lightboxWork.imageAlt}
                fill
                sizes="(min-width: 896px) 840px, 95vw"
                className="object-contain"
              />
            </div>
            <div className="flex w-full flex-col gap-1 border-t border-border pt-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h4 className="font-serif text-lg font-bold text-foreground sm:text-xl">
                  {lightboxWork.title}
                </h4>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  {lightboxWork.studentName} <span aria-hidden="true">·</span> {lightboxWork.medium}
                </p>
              </div>
              <span className="inline-flex self-start rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary sm:self-auto">
                {lightboxWork.category === "student-showcase" ? "Student Showcase" : "Studio Collection"}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
