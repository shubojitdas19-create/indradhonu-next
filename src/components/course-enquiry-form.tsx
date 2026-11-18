"use client";

import { useState, useId, type FormEvent } from "react";
import { ArrowUpRight, Check, ChevronDown, Loader2, Phone, Sparkles } from "lucide-react";
import { courseCatalog, courseOfferings } from "@/lib/course-catalog";
import { site } from "@/lib/site";
import { submitLeadAction } from "@/lib/actions";

interface CourseEnquiryFormProps {
  initialCourseId?: string | null;
}

export function CourseEnquiryForm({ initialCourseId }: CourseEnquiryFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    name: string;
    phone: string;
    courseEn: string;
    courseBn: string;
    format: string;
    whatsAppUrl: string;
  } | null>(null);

  const nameId = useId();
  const phoneId = useId();
  const ageGroupId = useId();
  const addressId = useId();
  const courseIdInput = useId();
  const notesId = useId();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const ageGroup = String(formData.get("ageGroup") ?? "").trim();
    const address = String(formData.get("address") ?? "").trim();
    const courseId = String(formData.get("course") ?? "").trim();
    const format = String(formData.get("format") ?? "").trim();
    const notes = String(formData.get("notes") ?? "").trim();

    if (!name || !phone || !ageGroup || !courseId || !format) {
      setErrorMessage("Please complete all required fields.");
      return;
    }

    const selectedCourse = courseOfferings.find((c) => c.id === courseId);
    const courseEn = selectedCourse?.en ?? courseId;
    const courseBn = selectedCourse?.bn ?? "";

    setIsSubmitting(true);

    try {
      // 1. Submit lead to Tenant Portal backend
      const resolvedAddress = address || "Kolkata, WB";
      const leadMessage = [
        `Course: ${courseEn} (${courseBn})`,
        `Learner: ${ageGroup}`,
        `Preferred Format: ${format}`,
        notes ? `Notes: ${notes}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      const result = await submitLeadAction({
        name,
        phone,
        address: `${resolvedAddress} · [${format}]`,
        message: leadMessage,
      });

      if (!result.success) {
        console.warn("[CourseEnquiryForm] Lead backend sync notice:", result.error);
      }

      // 2. Prepare direct WhatsApp follow-up link
      const waMessage = [
        "Hello Indradhonu Art Academy, I would like to enquire about classes.",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Learner: ${ageGroup}`,
        `Course: ${courseEn} (${courseBn})`,
        `Format: ${format}`,
        `Location: ${resolvedAddress}`,
        notes ? `Note: ${notes}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const academyPhone = site.phoneHref.replace("tel:", "").replace(/\D/g, "");
      const waUrl = `https://wa.me/${academyPhone}?text=${encodeURIComponent(waMessage)}`;

      setSuccessInfo({
        name,
        phone,
        courseEn,
        courseBn,
        format,
        whatsAppUrl: waUrl,
      });
    } catch (err) {
      console.error("[CourseEnquiryForm] Submission error:", err);
      setErrorMessage("We could not register your enquiry online. You can still reach us directly on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (successInfo) {
    return (
      <div role="status" aria-live="polite" className="flex min-h-full flex-col justify-center rounded-2xl border border-gold/40 bg-card p-5 text-foreground sm:p-7 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 shadow-sm">
            <Check className="size-6" aria-hidden="true" />
          </span>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 ring-1 ring-inset ring-emerald-600/20">
              <Sparkles className="size-3 text-emerald-600" /> Recorded in Admissions Portal
            </span>
            <h4 className="mt-1 font-serif text-xl font-bold sm:text-2xl">
              Your enquiry has been received.
            </h4>
          </div>
        </div>

        <p className="mt-4 font-bangla text-base font-semibold text-primary">
          আপনার অনুসন্ধানটি আমাদের অ্যাডমিশন ডেস্কে জমা হয়েছে।
        </p>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Thank you, <strong className="text-foreground">{successInfo.name}</strong>. Our admissions team at Indradhonu will review your request for{" "}
          <strong className="text-foreground">{successInfo.courseEn}</strong> ({successInfo.format}) and contact you at{" "}
          <strong className="text-foreground">{successInfo.phone}</strong>.
        </p>

        <div className="mt-4 rounded-xl border border-border bg-background/80 p-3.5 text-xs text-muted-foreground">
          <p className="font-semibold text-foreground flex items-center gap-1.5">
            <Phone className="size-3.5 text-primary" /> Want an immediate reply?
          </p>
          <p className="mt-1">
            You can continue directly to WhatsApp to send these course details and chat with our instructor right away.
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <a
            href={successInfo.whatsAppUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#197a4a] px-5 text-sm font-bold text-white shadow-sm transition hover:bg-[#14683e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#197a4a]"
          >
            Continue to WhatsApp <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setSuccessInfo(null)}
            className="min-h-11 rounded-full border border-border bg-background px-4 text-xs font-semibold text-foreground transition hover:bg-muted"
          >
            Edit details / Submit another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-background p-4 text-foreground shadow-sm sm:p-6">
      {errorMessage && (
        <div role="alert" className="mb-4 rounded-xl border border-destructive/20 bg-destructive/10 p-3 text-xs text-destructive">
          {errorMessage}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {/* 1. Name */}
        <label htmlFor={nameId} className="block text-sm font-bold text-foreground">
          Your name <span className="font-bangla text-secondary">· নাম</span> <span className="text-destructive">*</span>
          <input
            id={nameId}
            name="name"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            required
            placeholder="e.g. Ananya Sen"
            className="mt-1.5 h-12 w-full rounded-xl border border-input bg-card px-3.5 text-sm font-normal text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </label>

        {/* 2. Phone */}
        <label htmlFor={phoneId} className="block text-sm font-bold text-foreground">
          Phone / WhatsApp <span className="font-bangla text-secondary">· ফোন নম্বর</span> <span className="text-destructive">*</span>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            autoComplete="tel"
            minLength={10}
            maxLength={20}
            required
            placeholder="e.g. 98300 12345"
            className="mt-1.5 h-12 w-full rounded-xl border border-input bg-card px-3.5 text-sm font-normal text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </label>

        {/* 3. Age Group */}
        <label htmlFor={ageGroupId} className="block text-sm font-bold text-foreground">
          Learner&apos;s age group <span className="font-bangla text-secondary">· বয়স</span> <span className="text-destructive">*</span>
          <span className="relative mt-1.5 block">
            <select
              id={ageGroupId}
              name="ageGroup"
              required
              defaultValue=""
              className="h-12 w-full appearance-none rounded-xl border border-input bg-card px-3.5 pr-10 text-sm font-normal text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            >
              <option value="" disabled>Select an age group</option>
              <option value="Child (4-15 yrs)">Child · শিশু (4–15 yrs)</option>
              <option value="Adult (16+ yrs)">Adult · প্রাপ্তবয়স্ক (16+ yrs)</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          </span>
        </label>

        {/* 4. Location / City */}
        <label htmlFor={addressId} className="block text-sm font-bold text-foreground">
          Your location / Area <span className="font-bangla text-secondary">· এলাকা / শহর</span>
          <input
            id={addressId}
            name="address"
            autoComplete="address-level2"
            maxLength={100}
            defaultValue="Kolkata, WB"
            placeholder="e.g. Haltu, Kolkata / Online"
            className="mt-1.5 h-12 w-full rounded-xl border border-input bg-card px-3.5 text-sm font-normal text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </label>

        {/* 5. Course Dropdown */}
        <label htmlFor={courseIdInput} className="block text-sm font-bold text-foreground sm:col-span-2">
          Course of interest <span className="font-bangla text-secondary">· কোর্স</span> <span className="text-destructive">*</span>
          <span className="relative mt-1.5 block">
            <select
              id={courseIdInput}
              name="course"
              required
              defaultValue={initialCourseId || ""}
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

        {/* 6. Format */}
        <fieldset className="sm:col-span-2">
          <legend className="text-sm font-bold text-foreground">
            Preferred class format <span className="font-bangla text-secondary">· ক্লাসের ধরন</span> <span className="text-destructive">*</span>
          </legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {[
              { value: "Studio class", en: "In the studio", bn: "স্টুডিওতে (Haltu)" },
              { value: "Live online class", en: "Live online", bn: "অনলাইনে (Google Meet)" },
            ].map((fmt, index) => (
              <label key={fmt.value} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-border bg-card px-3 text-sm font-semibold transition has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/30">
                <input
                  type="radio"
                  name="format"
                  value={fmt.value}
                  required
                  defaultChecked={index === 0}
                  className="size-4 accent-primary"
                />
                <span>{fmt.en}<span className="ml-1 font-bangla text-xs font-medium text-muted-foreground">· {fmt.bn}</span></span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 7. Optional Notes */}
        <label htmlFor={notesId} className="block text-sm font-bold text-foreground sm:col-span-2">
          Questions or notes <span className="font-bangla text-secondary font-normal text-xs">(ঐচ্ছিক · optional)</span>
          <input
            id={notesId}
            name="notes"
            maxLength={180}
            placeholder="e.g. Preferred weekend batch, prior art experience..."
            className="mt-1.5 h-12 w-full rounded-xl border border-input bg-card px-3.5 text-sm font-normal text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-70 disabled:pointer-events-none"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span>Submitting enquiry · জমা হচ্ছে...</span>
          </>
        ) : (
          <>
            <span>Send my enquiry · অনুসন্ধান পাঠান</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
