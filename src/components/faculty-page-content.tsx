import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Quote } from "lucide-react";
import { facultyProfiles } from "@/lib/faculty-profiles";

export function FacultyPageContent() {
  return (
    <>
      <section className="relative overflow-hidden bg-foreground text-background">
        <div className="rainbow-rule h-1.5" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
          <nav aria-label="Breadcrumb" className="text-xs text-background/65">
            <Link href="/" className="transition hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span aria-current="page" className="text-background">Our faculty</span>
          </nav>
          <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-end lg:gap-12">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold sm:text-sm">The people behind the practice</p>
              <h1 className="mt-4 font-serif text-4xl font-bold leading-[1.04] tracking-tight text-background sm:text-6xl lg:text-7xl">
                Meet the makers
                <span className="block text-gold">who help you grow.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-background/75 sm:text-base sm:leading-7">
                A good art class is shaped by curiosity, care, and a teacher who sees what you can become. Get to know the educators and creative guides of Indradhonu.
              </p>
              <Link href="#faculty-list" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-bold text-foreground transition hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                Meet the faculty <ArrowDown className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="border-t border-background/20 pt-4 lg:border-l lg:border-t-0 lg:pb-1 lg:pl-7 lg:pt-0">
              <p className="font-serif text-4xl font-bold leading-none text-gold">06</p>
              <p className="mt-2 text-sm leading-6 text-background/70">educator profiles<br />across a range of art forms</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faculty-list" aria-labelledby="faculty-list-title" className="paper-grain scroll-mt-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14 lg:py-16">
          <div className="mb-7 flex flex-col gap-3 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Learn with care</p>
              <h2 id="faculty-list-title" className="mt-2 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl">Artists who love to teach.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-right">Different practices, one shared belief: every learner deserves room to discover their own way of making.</p>
          </div>

          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
            {facultyProfiles.map((faculty, index) => (
              <li key={faculty.name} className="group overflow-hidden rounded-3xl border border-border/70 bg-card shadow-[0_12px_36px_-30px_rgba(34,30,22,0.45)] transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_22px_44px_-32px_rgba(34,30,22,0.5)] motion-reduce:transform-none motion-reduce:transition-none">
                <article>
                  <div className={`relative aspect-[1.45/1] overflow-hidden sm:aspect-[1.25/1] ${faculty.name === "Sudeshna Chakraborty" ? "bg-[#080808]" : "bg-muted"}`}>
                    <Image
                      src={faculty.image}
                      alt={faculty.imageAlt}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className={faculty.name === "Sudeshna Chakraborty" ? "object-contain object-bottom" : "object-cover object-center transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transition-none"}
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-foreground backdrop-blur">
                      {faculty.isIllustrative ? "Illustrative profile" : "Academy principal"}
                    </span>
                    <span aria-hidden="true" className="absolute bottom-3 right-3 font-mono text-xs font-semibold text-background [text-shadow:0_1px_6px_rgba(0,0,0,0.7)]">{String(index + 1).padStart(2, "0")}</span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.13em] text-secondary">{faculty.role}</p>
                    <h3 className="mt-2 font-serif text-2xl font-bold leading-tight text-foreground">{faculty.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{faculty.about}</p>

                    <div className="mt-5">
                      <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-foreground">Specialties</h4>
                      <ul className="mt-2 flex flex-wrap gap-2" aria-label={`${faculty.name} specialties`}>
                        {faculty.specialties.map((specialty) => (
                          <li key={specialty} className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">{specialty}</li>
                        ))}
                      </ul>
                    </div>

                    <blockquote className="mt-5 flex gap-3 border-t border-border/70 pt-4">
                      <Quote className="mt-0.5 size-4 shrink-0 text-secondary" aria-hidden="true" />
                      <div>
                        <p className="font-serif text-base italic leading-6 text-foreground">“{faculty.saying}”</p>
                        <footer className="mt-2 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Teaching thought</footer>
                      </div>
                    </blockquote>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <p className="mt-7 rounded-2xl border border-secondary/20 bg-secondary/5 px-4 py-3 text-xs leading-5 text-muted-foreground sm:mt-9 sm:px-5 sm:py-4 sm:text-sm">
            Transparency note: Sudeshna Chakraborty is the academy principal named in the project information. The other five faculty profiles, portraits, specialties, and teaching thoughts are illustrative placeholders—not verified staff biographies or direct quotations.
          </p>
        </div>
      </section>

      <section className="bg-muted px-4 pb-10 sm:px-8 sm:pb-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-[1.75rem] bg-primary px-5 py-6 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary-foreground/70">Your creative journey</p>
            <h2 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">Ready to find your first brushstroke?</h2>
            <p className="mt-2 text-sm leading-6 text-primary-foreground/80">Explore classes for children and adults at our Haltu studio or online.</p>
          </div>
          <Link href="/#courses" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-background px-5 py-2.5 text-sm font-bold text-foreground transition hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
            Explore classes <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
