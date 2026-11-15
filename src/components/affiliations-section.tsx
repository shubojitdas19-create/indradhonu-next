import Image from "next/image";
import { Award, Landmark } from "lucide-react";

const affiliations = [
  {
    number: "০১",
    name: "Calcutta Talent Search School",
    labelBn: "পরীক্ষা ও মূল্যায়ন",
    labelEn: "ACADEMIC EXAMINATION AFFILIATION",
    detailBn: "বোর্ড পরীক্ষায় অংশগ্রহণের সুযোগ রয়েছে।",
    detailEn: "Board examination opportunities through our affiliation with Calcutta Talent Search School.",
    image: "/images/art-examination.png",
    imageAlt: "Students focused on drawing during an art examination in a classroom",
    icon: Award,
    color: "bg-gold text-gold-foreground",
  },
  {
    number: "০২",
    name: "Pracheen Kala Kendra",
    labelBn: "শিল্প ও সংস্কৃতির সংযোগ",
    labelEn: "CULTURAL ARTS AFFILIATION",
    detailBn: "শিল্প ও সংস্কৃতির প্রসারে নিবেদিত প্রতিষ্ঠানের সঙ্গে যুক্ত।",
    detailEn: "Attached to Pracheen Kala Kendra, an organisation dedicated to art and culture.",
    image: "/images/cultural-art-workshop.png",
    imageAlt: "An artist painting a Bengali folk-art motif during a creative workshop",
    icon: Landmark,
    color: "bg-secondary text-secondary-foreground",
  },
];

export function AffiliationsSection() {
  return (
    <section aria-labelledby="affiliations-title" className="relative overflow-hidden bg-foreground text-background">
      <div className="rainbow-rule rainbow-rule-animated h-1.5 w-full" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-7 px-4 py-8 sm:gap-10 sm:py-12 md:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16 lg:py-16">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/5 px-3 py-1.5 text-xs font-semibold text-gold">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            <span className="font-bangla text-sm">শেখার পথে স্বীকৃতি</span>
            <span aria-hidden="true">·</span>
            Learning &amp; recognition
          </p>
          <h2
            id="affiliations-title"
            className="mt-5 text-balance font-bangla text-4xl font-semibold leading-[1.15] tracking-normal text-background sm:text-5xl lg:text-[3.4rem]"
          >
            আঁকার হাতেখড়ি,
            <span className="mt-1 block text-gold">স্বীকৃতির পথচলা।</span>
          </h2>
          <p className="mt-4 max-w-md text-pretty text-sm leading-7 text-background/75 sm:text-base">
            Learn, create, and grow with the support of trusted art education affiliations.
            <span className="mt-1 block font-bangla text-base text-background/90">
              শেখা হোক আনন্দে, এগিয়ে চলা হোক আত্মবিশ্বাসে।
            </span>
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {affiliations.map((affiliation) => {
            const Icon = affiliation.icon;

            return (
              <li
                key={affiliation.number}
                className="group relative flex min-h-56 flex-col overflow-hidden rounded-xl border border-background/15 bg-background p-5 text-foreground shadow-[0_10px_30px_-20px_rgba(0,0,0,0.55)] transition duration-300 hover:-translate-y-1 sm:min-h-64 sm:p-6"
              >
                <div className={`-mx-5 -mt-5 mb-0 flex items-center justify-between px-5 py-3 sm:-mx-6 sm:-mt-6 sm:px-6 ${affiliation.color}`}>
                  <span className="font-bangla text-sm font-bold">{affiliation.labelBn}</span>
                  <span className="font-bangla text-2xl font-bold leading-none">{affiliation.number}</span>
                </div>
                <div className="relative -mx-5 h-32 overflow-hidden sm:-mx-6 sm:h-36">
                  <Image
                    src={affiliation.image}
                    alt={affiliation.imageAlt}
                    fill
                    sizes="(min-width: 640px) 25vw, 90vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex size-10 items-center justify-center rounded-full bg-foreground text-gold">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="mt-auto pt-5">
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.15em] text-secondary">
                    {affiliation.labelEn}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                    {affiliation.name}
                  </h3>
                  <p className="mt-2 font-bangla text-sm leading-relaxed text-muted-foreground">
                    {affiliation.detailBn}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {affiliation.detailEn}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="rainbow-rule rainbow-rule-animated h-1.5 w-full" aria-hidden="true" />
    </section>
  );
}
