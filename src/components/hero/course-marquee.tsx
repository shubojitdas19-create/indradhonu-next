import { courses } from "@/lib/site";

const dotColors = [
  "bg-[var(--rainbow-1)]",
  "bg-[var(--rainbow-2)]",
  "bg-[var(--rainbow-3)]",
  "bg-[var(--rainbow-4)]",
  "bg-[var(--rainbow-5)]",
  "bg-[var(--rainbow-6)]",
  "bg-[var(--rainbow-7)]",
  "bg-[var(--rainbow-1)]",
];

function CourseRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {courses.map((course, index) => (
        <li key={course.en} className="flex items-center gap-4 px-5 md:gap-6 md:px-7">
          <span className={`size-2 rounded-full ${dotColors[index]}`} aria-hidden="true" />
          <span className="whitespace-nowrap font-serif text-2xl md:text-3xl">{course.en}</span>
          <span className="whitespace-nowrap font-bangla text-sm text-background/55 md:text-base">
            {course.bn}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function CourseMarquee() {
  return (
    <div className="relative bg-foreground py-5 text-background">
      <h2 className="sr-only">Courses offered</h2>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <CourseRow />
        <CourseRow hidden />
      </div>
    </div>
  );
}
