import { Palette } from "lucide-react";

export function RotatingBadge() {
  return (
    <div className="relative flex size-full items-center justify-center rounded-full bg-gold text-gold-foreground shadow-xl ring-4 ring-background">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
        </defs>
        <text
          className="fill-current text-[8.4px] font-bold uppercase"
          style={{ letterSpacing: "0.12em" }}
        >
          <textPath href="#badge-circle" textLength="228" lengthAdjust="spacing">
            Admission Open · Since 2002 · Enrol Now ·
          </textPath>
        </text>
      </svg>
      <span className="flex size-[42%] items-center justify-center rounded-full bg-foreground text-gold">
        <Palette className="size-1/2" aria-hidden="true" />
      </span>
      <span className="sr-only">Admission open — ভর্তি চলছে</span>
    </div>
  );
}
