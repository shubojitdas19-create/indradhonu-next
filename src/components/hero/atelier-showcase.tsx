import Link from "next/link";
import { Award, Compass, Landmark, Palette, Sparkles } from "lucide-react";

interface ProvenanceItem {
  icon: typeof Award;
  title: string;
  bn: string;
  desc: string;
}

const provenanceItems: ProvenanceItem[] = [
  {
    icon: Landmark,
    title: "Est. 2002",
    bn: "২৪ বছরের ঐতিহ্য",
    desc: "Two decades of fine art mentorship in Kolkata",
  },
  {
    icon: Award,
    title: "Board Certified",
    bn: "বোর্ড পরীক্ষা অনুমোদিত",
    desc: "Calcutta Talent Search School & Pracheen Kala Kendra",
  },
  {
    icon: Compass,
    title: "Studio & Online",
    bn: "স্টুডিও ও অনলাইন ক্লাস",
    desc: "Weekend Haltu studio & interactive virtual batches",
  },
  {
    icon: Sparkles,
    title: "From ₹600 / mo",
    bn: "মাসিক ফি কাঠামো",
    desc: "Kids from ₹600 · Adults from ₹1000 per month",
  },
];

interface Discipline {
  en: string;
  bn: string;
  pigment: string;
  colorName: string;
}

const disciplines: Discipline[] = [
  { en: "Pencil Sketch", bn: "পেন্সিল স্কেচ", pigment: "oklch(0.35 0.02 270)", colorName: "Graphite" },
  { en: "Water Colour", bn: "জলরং", pigment: "oklch(0.62 0.17 235)", colorName: "Cobalt" },
  { en: "Oil Pastel", bn: "অয়েল প্যাস্টেল", pigment: "oklch(0.78 0.17 85)", colorName: "Cadmium" },
  { en: "Oil Painting", bn: "তৈলচিত্র", pigment: "oklch(0.5 0.14 45)", colorName: "Sienna" },
  { en: "Acrylic Painting", bn: "অ্যাক্রিলিক", pigment: "oklch(0.55 0.22 25)", colorName: "Crimson" },
  { en: "Kalighat Pat", bn: "কালীঘাট পট", pigment: "oklch(0.58 0.18 35)", colorName: "Terracotta" },
  { en: "Fabric Painting", bn: "ফ্যাব্রিক", pigment: "oklch(0.58 0.14 160)", colorName: "Viridian" },
  { en: "3D Relief & Craft", bn: "রিলিফ চিত্র", pigment: "oklch(0.78 0.15 78)", colorName: "Ochre" },
];

export function AtelierShowcase() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-border/80 bg-card/75 shadow-xs backdrop-blur-sm">
      {/* Tier 1: Archival Provenance Highlights */}
      <div className="border-b border-border/60 p-3 sm:p-4">
        <div className="grid grid-cols-2 gap-3 divide-y-0 sm:gap-4 md:grid-cols-4 md:divide-x md:divide-border/60">
          {provenanceItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex flex-col gap-1 ${index !== 0 ? "md:pl-4" : ""}`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="flex size-6 items-center justify-center rounded-full bg-gold/15 text-gold-foreground">
                    <Icon className="size-3 text-secondary" aria-hidden="true" />
                  </span>
                  <span className="font-bangla text-[0.68rem] font-medium text-secondary/90 sm:text-xs">
                    {item.bn}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-sm font-semibold tracking-tight text-foreground sm:text-[0.92rem]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[0.7rem] leading-snug text-muted-foreground sm:text-[0.74rem]">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tier 2: Disciplines Palette Bar */}
      <div className="bg-background/40 px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
          {/* Label */}
          <div className="flex shrink-0 items-center gap-2">
            <span className="flex size-5 items-center justify-center rounded-full bg-secondary/10 text-secondary">
              <Palette className="size-3" aria-hidden="true" />
            </span>
            <div className="flex items-baseline gap-1.5 leading-none">
              <span className="font-serif text-xs font-semibold tracking-wide text-foreground">
                Disciplines at the Atelier
              </span>
              <span className="font-bangla text-[0.7rem] text-secondary">
                · শিল্পের মাধ্যমসমূহ
              </span>
            </div>
          </div>

          {/* Palette Chips */}
          <div className="relative w-full overflow-hidden md:w-auto">
            <ul className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-0.5 scrollbar-none md:flex-wrap md:justify-end md:gap-1.5 md:pb-0">
              {disciplines.map((item) => (
                <li key={item.en} className="shrink-0">
                  <Link
                    href="#courses"
                    className="group flex items-center gap-1.5 rounded-full border border-border/80 bg-card px-2.5 py-1 text-[0.72rem] transition duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-xs"
                  >
                    <span
                      className="size-2 rounded-full ring-1 ring-background transition-transform duration-200 group-hover:scale-125"
                      style={{ backgroundColor: item.pigment }}
                      aria-hidden="true"
                    />
                    <span className="font-medium text-foreground/90 group-hover:text-foreground">
                      {item.en}
                    </span>
                    <span className="font-bangla text-[0.66rem] text-muted-foreground transition-colors group-hover:text-secondary">
                      {item.bn}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
