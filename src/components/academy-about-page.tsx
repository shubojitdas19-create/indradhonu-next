import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brush,
  Eye,
  MapPin,
  Sparkles,
} from "lucide-react";
import { site } from "@/lib/site";

const teachingPillars = [
  {
    number: "01",
    icon: Eye,
    title: "Observe",
    description: "Notice shape, light, colour, and the small details that make a subject yours.",
  },
  {
    number: "02",
    icon: Brush,
    title: "Practise",
    description: "Build drawing and painting skills through patient, guided weekly lessons.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Explore",
    description: "Try different materials and find a creative voice that feels like your own.",
  },
];

export function AcademyAboutPage() {
  return (
    <div className="overflow-hidden bg-background">
      <section aria-labelledby="about-title" className="relative bg-background">
        <div className="rainbow-rule h-1.5 w-full" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-5 sm:pb-14 sm:pt-7 md:px-8 lg:pb-20 lg:pt-9">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-medium text-muted-foreground sm:mb-10">
            <Link href="/" className="transition hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-foreground">Our story</span>
          </nav>

          <div className="grid items-center gap-8 md:grid-cols-[1fr_0.85fr] md:gap-12 lg:gap-20">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
                <span className="size-2 rounded-full bg-secondary" aria-hidden="true" />
                Our story <span aria-hidden="true">·</span> আমাদের কথা
              </p>
              <h1 id="about-title" className="mt-5 text-balance font-serif text-4xl font-bold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl">
                A place to begin, learn, and keep creating.
                <span className="mt-3 block font-bangla text-3xl font-bold leading-snug text-primary sm:text-4xl">
                  শুরু হোক রঙে রঙে।
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                Since 2002, Indradhonu Art Academy has made space for children and adults to discover the joy of art, one lesson and one new idea at a time.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="#meet-sudeshna"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Meet our principal <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/#courses"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Explore classes <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <figure className="relative mx-auto w-full max-w-72 overflow-hidden rounded-[2rem] bg-foreground shadow-[0_28px_70px_-34px_rgba(20,24,45,0.65)] md:max-w-none">
              <Image
                src="/images/principal-sudeshna.png"
                alt="Sudeshna Chakraborty, principal of Indradhonu Art Academy"
                width={200}
                height={200}
                sizes="(min-width: 768px) 38vw, 90vw"
                className="aspect-[1.06/1] w-full object-cover mix-blend-screen"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/95 via-foreground/45 to-transparent px-5 pb-5 pt-16 text-background sm:px-6 sm:pb-6">
                <p className="font-serif text-xl font-bold sm:text-2xl">Sudeshna Chakraborty</p>
                <p className="mt-1 text-sm text-background/75">Principal, Indradhonu Art Academy</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="meet-sudeshna" aria-labelledby="principal-title" className="border-y border-border bg-card/65">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-10 sm:py-14 md:grid-cols-[0.42fr_1fr] md:gap-12 md:px-8 lg:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-secondary">The person behind the academy</p>
            <h2 id="principal-title" className="mt-2 font-serif text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              Guided by Sudeshna
            </h2>
          </div>
          <div className="max-w-3xl">
            <p className="text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Principal Sudeshna Chakraborty welcomes learners at every stage, from a child making their first marks to an adult returning to art. Her approach is warm and encouraging: make time to look, give new skills room to grow, and let every student build confidence through practice.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              The academy offers weekly classes for children and adults at its Haltu studio and online through Google Meet, with opportunities to explore drawing, painting, and craft.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
              <MapPin className="size-4 text-secondary" aria-hidden="true" />
              Haltu, Kolkata · Studio and online classes
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 md:px-8 lg:py-16">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
              <BookOpen className="size-3.5 text-secondary" aria-hidden="true" />
              How we learn · শেখার ধরন
            </p>
            <h2 id="approach-title" className="mt-4 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              A little guidance. A lot of possibility.
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
              We combine foundational skills with open-ended exploration, so students have both the tools to grow and the freedom to make the work their own.
            </p>
          </div>
          <ol className="mt-7 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {teachingPillars.map(({ number, icon: Icon, title, description }) => (
              <li key={number} className="rounded-2xl border border-border bg-card p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-serif text-xl font-bold text-secondary/70">{number}</span>
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="studio-title" className="bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 md:px-8 lg:py-16">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-gold">A place to make</p>
              <h2 id="studio-title" className="mt-2 font-serif text-3xl font-bold sm:text-4xl">Learning in the studio</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-background/70 sm:text-base">
              A welcoming space for trying new materials, learning together, and making time for art.
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5">
            <figure className="relative min-h-56 overflow-hidden rounded-2xl bg-background/10 sm:min-h-72">
              <Image
                src="/images/cultural-art-workshop.png"
                alt="An artist painting a Bengali folk-art motif during a creative workshop"
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-700 hover:scale-[1.02]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/90 to-transparent px-4 pb-4 pt-14 text-sm font-semibold text-background">
                Explore colour and craft
              </figcaption>
            </figure>
            <figure className="relative min-h-56 overflow-hidden rounded-2xl bg-background/10 sm:min-h-72">
              <Image
                src="/images/art-examination.png"
                alt="Students focused on drawing during an art examination in a classroom"
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-700 hover:scale-[1.02]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/90 to-transparent px-4 pb-4 pt-14 text-sm font-semibold text-background">
                Practise with purpose
              </figcaption>
            </figure>
          </div>
          <p className="mt-3 text-xs text-background/60">Glimpses of daily studio sessions, annual examinations, and hands-on workshops at Haltu.</p>
        </div>
      </section>

      <section aria-labelledby="about-cta-title" className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14 md:px-8 lg:py-16">
          <div className="flex flex-col gap-6 rounded-[1.75rem] bg-primary px-5 py-7 text-primary-foreground sm:px-8 sm:py-9 md:flex-row md:items-center md:justify-between lg:px-10">
            <div className="max-w-2xl">
              <p className="font-bangla text-sm font-semibold text-primary-foreground/80">আপনার সৃজনশীল যাত্রা শুরু হোক</p>
              <h2 id="about-cta-title" className="mt-2 font-serif text-2xl font-bold leading-tight sm:text-3xl">
                Ready to make something of your own?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
                Explore our classes or get in touch to find the right place to begin.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
              <Link
                href="/#courses"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-bold text-foreground transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                Explore classes <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary-foreground/35 px-5 py-2.5 text-sm font-bold text-primary-foreground transition hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background"
              >
                Talk to us <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="mt-7 flex flex-col gap-2 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>Indradhonu Art Academy <span aria-hidden="true">·</span> ইন্দ্রধনু আর্ট অ্যাকাডেমি <span aria-hidden="true">·</span> Since 2002</p>
            <Link href="/" className="inline-flex min-h-9 items-center gap-2 font-semibold text-foreground transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              Back to home <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
