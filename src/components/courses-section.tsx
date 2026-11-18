"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { CourseCard } from "@/components/course-card";
import { CourseEnquiryForm } from "@/components/course-enquiry-form";
import { courseCatalog } from "@/lib/course-catalog";
import { X } from "lucide-react";

export function CoursesSection() {
  const enquiryDialogRef = useRef<HTMLDialogElement>(null);
  const [enquiryCourseId, setEnquiryCourseId] = useState<string | null>(null);

  function handleOpenEnquiry(courseId?: string) {
    setEnquiryCourseId(courseId ?? null);
    enquiryDialogRef.current?.showModal();
  }

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      event.currentTarget.close();
    }
  }

  return (
    <section id="courses" aria-labelledby="courses-title" className="paper-grain relative scroll-mt-20 overflow-hidden bg-background">
      <div id="admissions" className="scroll-mt-24" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8 md:px-8 lg:py-10">
        <div className="mb-6 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
              <span className="size-2 rounded-full bg-secondary" aria-hidden="true" />
              Drawing <span aria-hidden="true">·</span> Painting <span aria-hidden="true">·</span> Craft
            </p>
            <h2 id="courses-title" className="mt-4 text-balance font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Our Courses
              <span className="mt-1 block font-bangla text-3xl font-bold leading-snug text-primary sm:text-4xl lg:text-[2.75rem]">
                আমাদের কোর্সসমূহ
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
              From pencil sketch and watercolour to painting and hands-on craft, explore what we teach and find the course that feels like yours.
            </p>
          </div>
          <div className="hidden max-w-52 border-l-2 border-gold pl-3 sm:block">
            <p className="font-bangla text-sm font-bold leading-relaxed text-foreground">শিশু থেকে প্রাপ্তবয়স্ক</p>
            <p className="text-sm leading-relaxed text-muted-foreground">Creative classes for all ages</p>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {courseCatalog.map((course) => (
            <CourseCard key={course.id} course={course} onEnquire={handleOpenEnquiry} />
          ))}
        </ul>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-foreground p-4 text-background shadow-lg shadow-foreground/10 sm:mt-7 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="relative size-14 shrink-0 -rotate-3 overflow-hidden rounded-xl border-2 border-background/25 shadow-md sm:size-16">
              <Image src="/images/hero-studio.png" alt="A student painting in the academy studio" fill sizes="64px" className="object-cover" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold leading-tight sm:text-lg">Need help finding your class?</h3>
              <p className="mt-0.5 font-bangla text-sm font-semibold text-gold">কোন কোর্সটি তোমার জন্য?</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleOpenEnquiry()}
            aria-haspopup="dialog"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-gold px-5 text-sm font-bold text-foreground transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background sm:w-auto"
          >
            Ask about a class <span aria-hidden="true">·</span> <span className="font-bangla">জানুন</span>
          </button>
        </div>
      </div>

      <dialog
        ref={enquiryDialogRef}
        aria-labelledby="course-enquiry-title"
        onClick={closeOnBackdrop}
        className="m-auto max-h-[90dvh] w-[calc(100%-1rem)] max-w-2xl overflow-y-auto rounded-[1.5rem] border-0 bg-background p-0 text-foreground shadow-2xl backdrop:bg-foreground/70 sm:w-[calc(100%-3rem)]"
      >
        <div className="relative">
          <div className="relative h-28 overflow-hidden bg-foreground sm:h-36">
            <Image src="/images/hero-studio.png" alt="Art students painting together in the studio" fill sizes="(min-width: 672px) 640px, 100vw" className="object-cover opacity-60" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-foreground/75 via-foreground/25 to-foreground/20" />
            <span className="absolute bottom-4 left-5 font-bangla text-sm font-bold text-background sm:left-8">একটি ক্লাস দিয়ে শুরু হোক</span>
            <button
              type="button"
              aria-label="Close enquiry form"
              onClick={() => enquiryDialogRef.current?.close()}
              className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-background/95 text-foreground shadow-sm transition hover:bg-background focus-visible:outline-2 focus-visible:outline-primary"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="px-5 pb-6 pt-5 sm:px-8 sm:pb-8">
            <h2 id="course-enquiry-title" className="font-serif text-2xl font-bold leading-tight sm:text-3xl">
              Tell us what you&apos;d love to learn.
              <span className="mt-1 block font-bangla text-xl font-bold leading-snug text-primary sm:text-2xl">
                কী শিখতে ভালো লাগবে?
              </span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Share a few details and we&apos;ll help you find a class to begin your creative journey.
            </p>

            <div className="mt-5">
              <CourseEnquiryForm key={enquiryCourseId || "default"} initialCourseId={enquiryCourseId} />
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
