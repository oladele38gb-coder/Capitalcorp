import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactBand } from "@/components/ContactBand";
import { Reveal } from "@/components/Reveal";
import { Container, PageHeader, SectionHeading } from "@/components/ui";
import { portfolio, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Corporate finance and advisory services from Capital Corp, from fund raising and project finance to restructuring and M&A, plus portfolio management.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        heading={225}
        title={
          <>
            Corporate finance &amp; <span className="text-sky">advisory</span>.
          </>
        }
        intro="We offer corporate finance and advisory services to clients, backed by a team with over 100 years of combined experience and more than ₦50bn in deals executed."
      />

      <section className="py-24 sm:py-28">
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {services.map((g, i) => (
              <Reveal key={g.group} delay={(i % 2) * 100} className="h-full">
                <div className="group h-full rounded-3xl border border-line bg-white p-8 transition-colors hover:border-sky/50 sm:p-10">
                  <div className="flex items-start justify-between">
                    <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">{g.group}</h2>
                    <span className="font-display text-4xl font-normal text-aqua transition-colors group-hover:text-sky">
                      0{i + 1}
                    </span>
                  </div>
                  <ul className="mt-8 divide-y divide-line border-t border-line">
                    {g.items.map((item) => (
                      <li key={item} className="py-4 text-lg text-ink">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-navy-950 py-24 text-white sm:py-28">
        <div className="absolute inset-0 chart-grid-dark" aria-hidden />
        <Container className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="Portfolio management"
              title="Hands-on stewardship of the businesses we own"
              intro="We actively manage a portfolio of companies across finance, technology, energy and real estate, supporting each one to grow and create long-term value."
            />
            <Link
              href="/portfolio"
              className="mt-8 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.14em] text-sky hover:text-white"
            >
              See the portfolio <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {portfolio.map((c) => (
                <li key={c.id} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <span className="font-display font-semibold">{c.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
