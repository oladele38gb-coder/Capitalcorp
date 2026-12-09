import type { Metadata } from "next";
import { ContactBand } from "@/components/ContactBand";
import { Reveal } from "@/components/Reveal";
import { CompanyCard, Container, PageHeader } from "@/components/ui";
import { portfolio, sectors } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "The portfolio companies under Capital Corp's management, across finance, technology, energy and real estate.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        heading={135}
        title={
          <>
            Businesses we <span className="text-sky">nurture</span>.
          </>
        }
        intro="These are the portfolio companies under our management. Each one is a priority business in a sector we believe will shape the economy."
      />

      <section className="py-20 sm:py-28">
        <Container className="space-y-20">
          {sectors.map((s) => {
            const companies = portfolio.filter((c) => c.sector === s.slug);
            if (!companies.length) return null;
            return (
              <div key={s.slug}>
                <Reveal className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
                  <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                    {s.name}
                    {s.extra && <span className="text-sky"> &amp; {s.extra.title}</span>}
                  </h2>
                  <span className="font-display text-sm text-slate">
                    {companies.length} {companies.length === 1 ? "company" : "companies"}
                  </span>
                </Reveal>
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {companies.map((c, i) => (
                    <Reveal key={c.id} delay={i * 80} className="h-full">
                      <CompanyCard company={c} sectorName={s.name} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
