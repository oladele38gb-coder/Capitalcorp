import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Container, PageHeader } from "@/components/ui";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Capital Corp in Victoria Island, Lagos.",
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(company.mapQuery)}`;

  const items = [
    {
      icon: Mail,
      label: "Email us",
      value: company.email,
      href: `mailto:${company.email}`,
      cta: "Send an email",
    },
    {
      icon: Phone,
      label: "Call us",
      value: company.phone,
      href: company.phoneHref,
      cta: "Call now",
    },
    {
      icon: MapPin,
      label: "Visit us",
      value: `${company.address.line1}, ${company.address.line2}, ${company.address.city}`,
      href: directions,
      cta: "Get directions",
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        heading={315}
        title={
          <>
            We&rsquo;d love to <span className="text-sky">hear from you</span>.
          </>
        }
        intro="Whether it's a partnership, an advisory mandate or an investment enquiry, reach out and our team will get back to you."
      />

      <section className="py-20 sm:py-28">
        <Container className="grid gap-5 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 80} className="h-full">
              <a
                href={it.href}
                target={it.icon === MapPin ? "_blank" : undefined}
                rel={it.icon === MapPin ? "noopener noreferrer" : undefined}
                className="group flex h-full flex-col rounded-3xl border border-line bg-white p-8 transition-all hover:-translate-y-1 hover:border-sky/50 hover:shadow-[0_24px_50px_-28px_rgb(15_31_77/0.4)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mist text-sky transition-colors group-hover:bg-sky group-hover:text-white">
                  <it.icon className="h-5 w-5" aria-hidden />
                </span>
                <p className="eyebrow mt-8">{it.label}</p>
                <p className="mt-2 flex-1 break-words font-display text-lg font-medium text-navy">{it.value}</p>
                <span className="mt-6 text-sm font-semibold text-honolulu group-hover:underline">{it.cta} →</span>
              </a>
            </Reveal>
          ))}
        </Container>

        <Container className="mt-10">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-line bg-white">
              <iframe
                title="Map showing Capital Corp's office in Victoria Island, Lagos"
                src={mapSrc}
                className="h-[420px] w-full grayscale-[0.3]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
