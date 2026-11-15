import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, UsersRound } from "lucide-react";

const classDetails = [
  {
    icon: CalendarDays,
    title: "Once a week",
    titleBn: "সপ্তাহে একদিন",
    description: "A regular weekly class to make time for art and practice."
  },
  {
    icon: MapPin,
    title: "Studio or Google Meet",
    titleBn: "স্টুডিও অথবা অনলাইন",
    description: "Join in person at our Haltu studio or learn live on Google Meet."
  },
  {
    icon: UsersRound,
    title: "Kids to adults",
    titleBn: "শিশু থেকে প্রাপ্তবয়স্ক",
    description: "Classes welcome both children and adult learners."
  },
];

export function HowClassesWorkSection() {
  return (
    <section
      id="how-classes-work"
      aria-labelledby="how-classes-work-title"
      className="relative scroll-mt-20 overflow-hidden border-y border-border bg-card/60"
    >
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:gap-8 sm:py-10 md:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-12 lg:py-12">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
            <span className="size-2 rounded-full bg-secondary" aria-hidden="true" />
            How it works <span aria-hidden="true">·</span> কীভাবে ক্লাস হয়
          </p>
          <h2
            id="how-classes-work-title"
            className="mt-3 text-balance font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl"
          >
            How classes work
            <span className="mt-1 block font-bangla text-3xl font-bold leading-snug text-primary sm:text-4xl">
              ক্লাস কীভাবে হয়?
            </span>
          </h2>
          <p className="mt-2 max-w-lg text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            For kids and adults seeking weekly art classes and board-exam opportunities through Calcutta Talent Search School.
          </p>
        </div>

        <div>
          <ul className="grid gap-3 sm:grid-cols-3 sm:gap-3.5">
            {classDetails.map((detail) => {
              const Icon = detail.icon;
              return (
                <li
                  key={detail.title}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-background p-3 shadow-sm sm:flex-col sm:p-4 lg:p-5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif text-base font-bold leading-snug text-foreground sm:text-lg">
                      {detail.title}
                    </h3>
                    <p className="mt-0.5 font-bangla text-sm font-semibold text-secondary">{detail.titleBn}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {detail.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <Link
            href="#courses"
            className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-bold text-primary underline-offset-4 transition hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Explore our courses <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
