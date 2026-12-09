import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { ContactBand } from "@/components/ContactBand";
import { Reveal } from "@/components/Reveal";
import { CompanyCard, Container, PageHeader, SectionHeading } from "@/components/ui";
import { getCompany, getSector, sectors, type Company } from "@/lib/content";

type Params = { slug: string };

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const sector = getSector((await params).slug);
  if (!sector) return {};
  return {
    title: `${sector.name}${sector.extra ? ` & ${sector.extra.title}` : ""}`,
    description: sector.summary,
    openGraph: { images: [sector.image] },
  };
}

export default async function SectorPage({ params }: { params: Promise<Params> }) {
  const sector = getSector((await params).slug);
  if (!sector) notFound();

  const index = sectors.findIndex((s) => s.slug === sector.slug);
  const prev = sectors[(index - 1 + sectors.length) % sectors.length];
  const next = sectors[(index + 1) % sectors.length];
  const companies = sector.companies.map(getCompany).filter((c): c is Company => Boolean(c));

  return (
    <>
      <PageHeader
        eyebrow={`Sector · 0${index + 1}`}
        title={
          <>
            {sector.name}
            {sector.extra && <span className="text-sky"> &amp; {sector.extra.title}</span>}
          </>
        }
        intro={sector.headline}
        image={sector.image}
        imageAlt={sector.imageAlt}
      />

      <section className="py-24 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="eyebrow">Our approach</p>
            <p className="mt-4 font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium leading-snug text-navy">
              {sector.summary}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-slate">{sector.aim}</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-3xl bg-mist p-8">
              <p className="eyebrow">Focus areas</p>
              <ul className="mt-5 space-y-3">
                {sector.focus.map((f) => (
                  <li key={f} className="flex items-center gap-3 font-display text-lg text-navy">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-sky">
                      <Check className="h-4 w-4" aria-hidden />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      {sector.extra && (
        <section className="relative overflow-hidden bg-navy-950 py-24 text-white sm:py-28">
          <div className="absolute inset-0 chart-grid-dark" aria-hidden />
          <Container className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <SectionHeading dark eyebrow={sector.extra.title} title={sector.extra.body} />
              <p className="mt-6 text-lg leading-relaxed text-white/70">{sector.extra.aim}</p>
            </Reveal>
            <Reveal delay={120}>
              <ul className="space-y-3">
                {sector.extra.focus.map((f) => (
                  <li
                    key={f}
                    className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 font-display text-lg"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>
      )}

      {companies.length > 0 && (
        <section className="bg-white py-24 sm:py-28">
          <Container>
            <Reveal>
              <SectionHeading eyebrow="Portfolio" title={`Our ${sector.name.toLowerCase()} companies`} />
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {companies.map((c, i) => (
                <Reveal key={c.id} delay={i * 80} className="h-full">
                  <CompanyCard company={c} sectorName={sector.name} />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <nav aria-label="Other sectors" className="border-y border-line bg-paper">
        <Container className="grid grid-cols-2 divide-x divide-line">
          <Link href={`/sectors/${prev.slug}`} className="group flex flex-col gap-1 py-8 pr-4">
            <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" aria-hidden />
              Previous
            </span>
            <span className="font-display text-xl font-semibold text-navy sm:text-2xl">{prev.name}</span>
          </Link>
          <Link href={`/sectors/${next.slug}`} className="group flex flex-col items-end gap-1 py-8 pl-4 text-right">
            <span className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate">
              Next
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
            <span className="font-display text-xl font-semibold text-navy sm:text-2xl">{next.name}</span>
          </Link>
        </Container>
      </nav>

      <ContactBand />
    </>
  );
}

// Unknown slugs 404 instead of rendering on demand.
export const dynamicParams = false;

