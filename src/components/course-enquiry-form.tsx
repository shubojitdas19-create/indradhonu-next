"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { courseCatalog, courseOfferings } from "@/lib/course-catalog";
import { site } from "@/lib/site";

export function CourseEnquiryForm() {
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const ageGroup = String(formData.get("ageGroup") ?? "");
    const courseId = String(formData.get("course") ?? "");
    const format = String(formData.get("format") ?? "");
    const selectedCourse = courseOfferings.find((course) => course.id === courseId);

    if (!name || !ageGroup || !selectedCourse || !format) return;

    const message = [
      "Hello Indradhonu Art Academy, I would like to know more about classes.",
      "",
      `Name: ${name}`,
      `Learner: ${ageGroup}`,
      `Course: ${selectedCourse.en} (${selectedCourse.bn})`,
      `Preferred class: ${format}`,
    ].join("\n");
    const phone = site.phoneHref.replace("tel:", "").replace(/\D/g, "");
    setWhatsAppUrl(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
  }

  if (whatsAppUrl) {
    return (
      <div role="status" aria-live="polite" className="flex min-h-full flex-col justify-center rounded-2xl border border-gold/40 bg-background p-5 text-foreground sm:p-7">
        <span className="flex size-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
          <Check className="size-5" aria-hidden="true" />
        </span>
        <h4 className="mt-4 font-serif text-xl font-bold sm:text-2xl">Your enquiry is ready.</h4>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Thank you. Continue to send your course details and start a conversation with the academy.
        </p>
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#197a4a] px-5 text-sm font-bold text-white transition hover:bg-[#14683e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#197a4a]"
        >
          Continue to WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
        <button type="button" onClick={() => setWhatsAppUrl(null)} className="mt-3 min-h-10 text-sm font-semibold text-primary underline-offset-4 hover:underline">
          Edit my details
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-background p-4 text-foreground shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-bold text-foreground">
          Your name <span className="font-bangla text-secondary">· নাম</span>
          <input
            name="name"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            required
            placeholder="e.g. Ananya Sen"
            className="mt-1.5 h-12 w-full rounded-xl border border-input bg-card px-3.5 text-sm font-normal text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </label>

        <label className="block text-sm font-bold text-foreground">
          Learner&apos;s age group <span className="font-bangla text-secondary">· বয়স</span>
          <span className="relative mt-1.5 block">
            <select
              name="ageGroup"
              required
              defaultValue=""
              className="h-12 w-full appearance-none rounded-xl border border-input bg-card px-3.5 pr-10 text-sm font-normal text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            >
              <option value="" disabled>Select an age group</option>
              <option value="Child">Child · শিশু</option>
              <option value="Adult">Adult · প্রাপ্তবয়স্ক</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          </span>
        </label>

        <label className="block text-sm font-bold text-foreground sm:col-span-2">
          Course of interest <span className="font-bangla text-secondary">· কোর্স</span>
          <span className="relative mt-1.5 block">
            <select
              name="course"
              required
              defaultValue=""
              className="h-12 w-full appearance-none rounded-xl border border-input bg-card px-3.5 pr-10 text-sm font-normal text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            >
              <option value="" disabled>Choose a course</option>
              {courseCatalog.map((group) => (
                <optgroup key={group.id} label={`${group.en} · ${group.bn}`}>
                  {group.offerings.map((course) => (
                    <option key={course.id} value={course.id}>{course.en} · {course.bn}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          </span>
        </label>

        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-bold text-foreground">
            Preferred class format <span className="font-bangla text-secondary">· ক্লাসের ধরন</span>
          </legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {[
              { value: "Studio class", en: "In the studio", bn: "স্টুডিওতে" },
              { value: "Live online class", en: "Live online", bn: "অনলাইনে" },
            ].map((format) => (
              <label key={format.value} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-border bg-card px-3 text-sm font-semibold transition has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/30">
                <input
                  type="radio"
                  name="format"
                  value={format.value}
                  required
                  className="size-4 accent-primary"
                />
                <span>{format.en}<span className="ml-1 font-bangla text-xs font-medium text-muted-foreground">{format.bn}</span></span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <button type="submit" className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
        Send my enquiry <ArrowUpRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
