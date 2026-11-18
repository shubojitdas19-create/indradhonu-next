"use client";

import Image from "next/image";
import { useRef, type MouseEvent } from "react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { CourseGroup } from "@/lib/course-catalog";

export function CourseCard({ course, onEnquire }: { course: CourseGroup; onEnquire: (courseId?: string) => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      event.currentTarget.close();
    }
  }

  const primaryOfferingId = course.offerings[0]?.id || course.id;

  return (
    <li className="min-w-0">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        aria-label={`View ${course.en} course details`}
        className="group block w-full overflow-hidden rounded-2xl border border-border bg-card text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <span className="relative block aspect-[1.2/1] overflow-hidden bg-muted sm:aspect-[1.05/1] lg:aspect-[0.9/1]">
          <Image
            src={course.image}
            alt={course.imageAlt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 46vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-background/95 px-2.5 py-1 text-[0.68rem] font-bold leading-tight tracking-wide text-foreground shadow-sm backdrop-blur-sm sm:left-4 sm:top-4">
            {course.category}
          </span>
          <span className={`absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full text-xs font-bold text-primary-foreground shadow-sm sm:bottom-4 sm:right-4 ${course.accent}`}>
            {String(courseCatalogIndex(course.id)).padStart(2, "0")}
          </span>
        </span>
        <span className="block p-3.5 sm:p-5">
          <span className="block text-pretty font-serif text-base font-bold leading-snug text-foreground sm:text-xl">
            {course.en}
          </span>
          <span className="mt-0.5 block font-bangla text-sm font-semibold leading-snug text-secondary sm:text-base">
            {course.bn}
          </span>
          <span className="mt-3 flex flex-wrap gap-1.5">
            {course.highlights.map((highlight) => (
              <span key={highlight} className="rounded-full bg-muted px-2.5 py-1 text-xs leading-tight text-muted-foreground">
                {highlight}
              </span>
            ))}
          </span>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary sm:text-sm">
            Explore course details <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={`course-dialog-${course.id}`}
        onClick={closeOnBackdrop}
        className="m-auto max-h-[88dvh] w-[calc(100%-1rem)] max-w-4xl overflow-hidden rounded-[1.5rem] border-0 bg-background p-0 text-foreground shadow-2xl backdrop:bg-foreground/70 sm:w-[calc(100%-3rem)]"
      >
        <div className="grid max-h-[88dvh] overflow-y-auto md:grid-cols-[0.88fr_1.12fr] md:overflow-hidden">
          <div className="relative h-36 shrink-0 overflow-hidden bg-muted sm:h-48 md:h-full md:min-h-[30rem]">
            <Image
              src={course.image}
              alt={course.imageAlt}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/5 to-transparent" aria-hidden="true" />
            <span className="absolute bottom-3 left-4 rounded-full bg-background/95 px-3 py-1 text-[0.7rem] font-bold tracking-wide text-foreground shadow-sm sm:bottom-4 sm:left-5">
              {course.category}
            </span>
            <button
              type="button"
              aria-label="Close course details"
              onClick={() => dialogRef.current?.close()}
              className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-background/95 text-foreground shadow-sm transition hover:bg-background focus-visible:outline-2 focus-visible:outline-primary sm:right-4 sm:top-4"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex min-w-0 flex-col p-4 sm:p-6 md:max-h-[88dvh] md:overflow-y-auto md:p-7">
            <h2 id={`course-dialog-${course.id}`} className="font-serif text-2xl font-bold leading-tight sm:text-3xl">
              {course.en}
            </h2>
            <p className="mt-0.5 font-bangla text-base font-semibold text-secondary sm:text-lg">{course.bn}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{course.summary}</p>

            <div className="mt-4 border-t border-border pt-4">
              <h3 className="font-bangla text-sm font-bold text-foreground sm:text-base">
                এই কোর্সে যা যা শেখা যায় <span className="font-sans text-xs font-semibold text-muted-foreground sm:text-sm">· What you can explore</span>
              </h3>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {course.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-gold/15 px-3 py-1.5 font-bangla text-xs font-semibold text-foreground">শিশু থেকে প্রাপ্তবয়স্ক · All ages</span>
              <span className="rounded-full bg-muted px-3 py-1.5 font-bangla text-xs font-semibold text-foreground">স্টুডিও ও অনলাইন · Studio & online</span>
            </div>

            <button
              type="button"
              onClick={() => {
                dialogRef.current?.close();
                onEnquire(primaryOfferingId);
              }}
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Ask about this course <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </li>
  );
}

function courseCatalogIndex(id: CourseGroup["id"]) {
  return ["sketch", "watercolour", "painting", "special-art"].indexOf(id) + 1;
}
