import type { Metadata } from "next";
import { Compass } from "@/components/Compass";
import { ContactBand } from "@/components/ContactBand";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/motion";
import { Container, PageHeader, SectionHeading } from "@/components/ui";
import { about, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Capital Corp's vision, mission and ethos. A composite investment company creating wealth for shareholders.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={
          <>
            Navigating the landscape to reach our <span className="text-sky">investment objectives</span>.
          </>
        }
        intro={about.intro}
      />

      {/* Vision & mission */}
      <section className="py-24 sm:py-32">
        <Container className="grid gap-6 md:grid-cols-2">
          {[
            { label: "Vision", body: about.vision },
            { label: "Mission", body: about.mission },
          ].map((b, i) => (
            <Reveal key={b.label} delay={i * 100} className="h-full">
              <div className="h-full rounded-3xl border border-line bg-white p-8 sm:p-10">
                <p className="eyebrow">Our {b.label.toLowerCase()}</p>
                <p className="mt-5 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium leading-snug text-navy">
                  {b.body}
                </p>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* Ethos tripod */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Ethos" title="Founded on a tripod" intro={about.ethos.lead} />
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-3">
            {about.ethos.pillars.map((p, i) => (
              <Reveal key={p} delay={i * 100}>
                <div className="group relative overflow-hidden rounded-3xl bg-mist p-8">
                  <span className="font-display text-6xl font-normal text-aqua transition-colors group-hover:text-sky">
                    0{i + 1}
                  </span>
                  <h3 className="mt-6 font-heading text-2xl font-bold text-navy">{p}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Raison d'être + compass */}
      <section className="relative overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
        <div className="absolute inset-0 chart-grid-dark" aria-hidden />
        <Container className="relative grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <SectionHeading dark eyebrow="Raison d’être" title={about.raisonDetre} />
          </Reveal>
          <Reveal delay={120}>
            <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
              <Compass className="h-36 w-36 shrink-0 text-sky" accent="white" title="Compass" />
              <div>
                <p className="eyebrow !text-aqua">Our logo</p>
                <p className="mt-3 leading-relaxed text-white/75">{about.compass}</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Pedigree */}
      <section className="py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <SectionHeading eyebrow="Our pedigree" title="Experience that compounds" intro={about.pedigree} />
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80}>
                <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
                  <p className="font-display text-[clamp(2rem,3.5vw,2.8rem)] font-normal leading-none text-navy">
                    <CountUp value={s.value} />
                  </p>
                  <p className="mt-3 text-sm leading-snug text-slate">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
