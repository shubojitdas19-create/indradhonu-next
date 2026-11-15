import { Award, CalendarHeart, IndianRupee, Video } from "lucide-react";

const facts = [
  {
    icon: CalendarHeart,
    value: "Since 2002",
    bn: "২০০২ থেকে",
    label: "Two decades of teaching art in Kolkata",
  },
  {
    icon: Award,
    value: "Board Exams",
    bn: "বোর্ড পরীক্ষা",
    label: "Certified via Calcutta Talent Search School",
  },
  {
    icon: Video,
    value: "Live Online",
    bn: "অনলাইন ক্লাস",
    label: "Weekly classes on Google Meet",
  },
  {
    icon: IndianRupee,
    value: "From ₹600",
    bn: "মাসিক ফি",
    label: "Per month for kids · ₹1000 adults",
  },
];

export function HeroFacts() {
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-8">
      <h2 className="sr-only">Academy at a glance</h2>
      <ul className="grid grid-cols-2 overflow-hidden rounded-3xl border border-border bg-card shadow-sm lg:grid-cols-4">
        {facts.map((fact, index) => {
          const Icon = fact.icon;
          return (
            <li
              key={fact.value}
              className={`flex flex-col gap-3 p-5 sm:p-6 lg:p-7 ${index % 2 === 0 ? "border-r" : ""} ${
                index < 2 ? "border-b lg:border-b-0" : ""
              } lg:border-r lg:last:border-r-0`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary/8 text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="font-bangla text-sm text-secondary">{fact.bn}</span>
              </div>
              <div>
                <p className="font-serif text-xl leading-tight text-foreground sm:text-2xl">{fact.value}</p>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted-foreground sm:text-sm">
                  {fact.label}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
