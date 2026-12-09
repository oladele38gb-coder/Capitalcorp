import { Compass } from "./Compass";
import { Reveal } from "./Reveal";
import { ScrollSpin } from "./motion";
import { ButtonLink, Container } from "./ui";

export function ContactBand() {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-center sm:px-12 sm:py-20">
            <ScrollSpin turn={140} className="pointer-events-none absolute -right-20 -top-20 h-80 w-80">
              <Compass className="h-full w-full text-sky/25" accent="rgb(69 174 224 / 0.3)" heading={40} />
            </ScrollSpin>
            <ScrollSpin turn={-120} className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64">
              <Compass className="h-full w-full text-white/[0.06]" accent="rgb(255 255 255 / 0.08)" heading={-60} />
            </ScrollSpin>
            <h2 className="relative mx-auto max-w-2xl font-heading text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight text-white">
              Let&rsquo;s chart the next <span className="text-sky">opportunity</span> together.
            </h2>
            <p className="relative mx-auto mt-4 max-w-lg text-white/80">
              Partnerships, advisory mandates or investment enquiries: our team in Victoria Island would
              love to hear from you.
            </p>
            <div className="relative mt-8 flex justify-center">
              <ButtonLink href="/contact" variant="light">
                Get in touch
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
