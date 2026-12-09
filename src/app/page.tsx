import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Compass } from "@/components/Compass";
import { Reveal } from "@/components/Reveal";
import { CountUp, ScrollSpin } from "@/components/motion";
import { ContactBand } from "@/components/ContactBand";
import { CurrencyConverter } from "@/components/converter/CurrencyConverter";
import { ButtonLink, CompanyMark, Container, SectionHeading } from "@/components/ui";
import { about, getCompany, portfolio, sectors, services, stats } from "@/lib/content";

export default function Home() {
  const featured = portfolio.filter((c) => c.featured);

  return (
    <>
      <Hero />

      {/* Stats band */}
      <section id="intro" className="bg-navy-900 text-white">
        <Container className="grid grid-cols-2 gap-y-10 py-14 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="px-2 lg:border-l lg:border-white/10 lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <p className="font-display text-[clamp(2.2rem,4vw,3.25rem)] font-normal leading-none text-white">
                <CountUp value={s.value} />
              </p>
              <p className="mt-3 max-w-[14rem] text-sm leading-snug text-white/65">{s.label}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* Who we are */}
      <section className="py-24 sm:py-32">
        <Container className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Who we are"
              title={
                <>
                  A disciplined investor with an{" "}
                  <span className="text-sky">opportunistic</span> eye.
                </>
              }
              intro={about.intro}
            />
            <p className="mt-5 max-w-2xl leading-relaxed text-slate">{about.philosophy}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/about">Our story</ButtonLink>
              <ButtonLink href="/services" variant="ghost">
                What we do
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <figure className="relative mx-auto max-w-md rounded-3xl bg-mist p-8 sm:p-10">
              <Compass
                className="mx-auto h-44 w-44 text-navy sm:h-52 sm:w-52"
                accent="var(--color-sky)"
                title="The Capital Corp compass"
              />
              <figcaption className="mt-8">
                <p className="eyebrow">Why a compass</p>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-ink">{about.compass}</p>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      {/* Sectors */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Sectors"
              title="Where we invest"
              intro="A diverse portfolio, each investment carefully selected to capitalise on emerging opportunities, drive innovation and generate sustainable returns."
            />
            <Link
              href="/sectors"
              className="group inline-flex shrink-0 items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.14em] text-navy"
            >
              All sectors
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>

          {/* An index, not another wall of photos: the hero already shows the imagery */}
          <ol className="mt-14 border-t border-line">
            {sectors.map((s, i) => (
              <li key={s.slug}>
                <Reveal delay={i * 60}>
                  <Link
                    href={`/sectors/${s.slug}`}
                    className="group grid grid-cols-[2rem_1fr_auto] items-center gap-x-5 gap-y-3 border-b border-line py-7 transition-colors hover:bg-paper sm:gap-x-8 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.1fr)_7rem_auto] md:py-8"
                  >
                    <span className="font-display text-sm text-sky">0{i + 1}</span>
                    <h3 className="font-heading text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-none text-navy transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
                      {s.name}
                    </h3>
                    <p className="col-span-3 col-start-2 row-start-2 text-[0.95rem] leading-relaxed text-slate md:col-span-1 md:col-start-auto md:row-start-auto">
                      {s.short}.{" "}
                      <span className="text-navy">
                        {s.companies.map((id) => getCompany(id)?.name).join(", ")}
                      </span>
                    </p>
                    <div className="relative hidden h-20 w-28 overflow-hidden rounded-xl md:block">
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        sizes="112px"
                        className="object-cover grayscale transition-all duration-700 ease-out-expo group-hover:scale-110 group-hover:grayscale-0"
                      />
                    </div>
                    <span className="col-start-3 row-start-1 grid h-11 w-11 place-items-center rounded-full border border-line text-navy transition-colors group-hover:border-navy group-hover:bg-navy group-hover:text-white md:col-start-auto md:row-start-auto">
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Advisory services */}
      <section className="relative overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
        <div className="absolute inset-0 chart-grid-dark" aria-hidden />
        <Container className="relative">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="Corporate finance & advisory"
              title="Capital, structure and strategy for ambitious businesses"
              intro="Beyond our own portfolio, we advise clients on raising capital, structuring transactions and repositioning for growth."
            />
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((g, i) => (
              <Reveal key={g.group} delay={i * 80} className="h-full">
                <div className="h-full bg-navy-950 p-7">
                  <p className="font-display text-sm font-semibold text-sky">0{i + 1}</p>
                  <h3 className="mt-4 font-heading text-xl font-bold">{g.group}</h3>
                  <ul className="mt-5 space-y-2.5 text-sm text-white/70">
                    {g.items.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-sky" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <ButtonLink href="/services" variant="light">
              Explore our services
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      {/* Currency converter */}
      <section className="relative overflow-hidden bg-mist py-24 sm:py-32">
        <ScrollSpin turn={160} className="pointer-events-none absolute -left-40 top-10 h-[480px] w-[480px]">
          <Compass className="h-full w-full text-navy/[0.04]" accent="rgb(69 174 224 / 0.08)" heading={-30} />
        </ScrollSpin>
        <Container className="relative grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Currency converter"
              title="Compare exchange rates in seconds"
              intro="Pick any two currencies, enter an amount and compare. Rates are indicative mid-market rates refreshed through the day."
            />
          </Reveal>
          <Reveal delay={100}>
            <CurrencyConverter />
          </Reveal>
        </Container>
      </section>

      {/* Portfolio wall */}
      <section className="bg-white py-24 sm:py-28">
        <Container>
          <Reveal>
            <SectionHeading align="center" eyebrow="Portfolio" title="Companies we manage" />
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {featured.map((c, i) => (
              <Reveal key={c.id} delay={i * 60} className="h-full">
                <div className="grid h-32 place-items-center rounded-2xl border border-line bg-paper px-6 transition-colors hover:border-sky/50 hover:bg-white">
                  <CompanyMark company={c} />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href="/portfolio" variant="ghost">
              View portfolio
            </ButtonLink>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
