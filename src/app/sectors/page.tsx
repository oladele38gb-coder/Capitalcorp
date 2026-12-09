import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContactBand } from "@/components/ContactBand";
import { Reveal } from "@/components/Reveal";
import { Container, PageHeader } from "@/components/ui";
import { getCompany, sectors } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sectors",
  description:
    "Capital Corp invests across finance, technology, energy & marine, and real estate.",
};

export default function SectorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sectors"
        heading={90}
        title={
          <>
            Investing across <span className="text-sky">sectors</span>.
          </>
        }
        intro="We manage a diverse portfolio of investments across multiple sectors, each carefully selected to capitalise on emerging opportunities, drive innovation and generate sustainable returns."
      />

      <section className="py-20 sm:py-28">
        <Container className="space-y-6">
          {sectors.map((s, i) => (
            <Reveal key={s.slug}>
              <Link
                href={`/sectors/${s.slug}`}
                className="group grid overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-[0_30px_70px_-40px_rgb(15_31_77/0.45)] md:grid-cols-2"
              >
                <div className={`relative aspect-[16/10] md:aspect-auto md:min-h-[360px] ${i % 2 ? "md:order-2" : ""}`}>
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <p className="eyebrow">0{i + 1} · {s.short}</p>
                  <h2 className="mt-3 font-heading text-[clamp(1.8rem,3vw,2.5rem)] font-bold text-navy">
                    {s.name}
                    {s.extra && <span className="text-sky"> &amp; {s.extra.title}</span>}
                  </h2>
                  <p className="mt-4 leading-relaxed text-slate">{s.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.companies.map((id) => (
                      <li key={id} className="rounded-full bg-mist px-3 py-1.5 text-xs font-medium text-navy">
                        {getCompany(id)?.name}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-8 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.14em] text-navy">
                    Explore {s.name.toLowerCase()}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
