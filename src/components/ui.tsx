import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Compass } from "./Compass";
import { Reveal } from "./Reveal";
import { ClipReveal, MaskRise, SpinIn } from "./motion";
import type { Company } from "@/lib/content";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 sm:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${dark ? "!text-aqua" : ""}`}>{eyebrow}</p>
      <h2
        className={`mt-3 font-heading text-[clamp(1.9rem,3.6vw,3rem)] font-bold leading-[1.1] ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-4 text-[1.05rem] leading-relaxed ${dark ? "text-white/70" : "text-slate"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  heading = 35,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  image?: string;
  imageAlt?: string;
  /** Compass bearing for the decorative rose when there's no image. */
  heading?: number;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-paper chart-grid">
      <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <Reveal y={12}>
            <p className="eyebrow">{eyebrow}</p>
          </Reveal>
          <MaskRise delay={0.08} className="mt-4">
            <h1 className="max-w-3xl font-display text-[clamp(2.3rem,5vw,4rem)] font-normal leading-[1.05] text-navy">
              {title}
            </h1>
          </MaskRise>
          {intro && (
            <Reveal delay={250} y={16}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">{intro}</p>
            </Reveal>
          )}
        </div>

        {image ? (
          <ClipReveal
            delay={0.15}
            className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-[0_30px_70px_-35px_rgb(15_31_77/0.55)]"
          >
            <div className="relative h-full w-full">
              <Image src={image} alt={imageAlt ?? ""} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </ClipReveal>
        ) : (
          <div className="hidden justify-center lg:flex" aria-hidden>
            <SpinIn className="grid h-72 w-72 place-items-center rounded-full bg-white shadow-[0_30px_70px_-40px_rgb(15_31_77/0.45)] ring-1 ring-line">
              <Compass className="h-56 w-56 text-navy" accent="var(--color-sky)" heading={heading} />
            </SpinIn>
          </div>
        )}
      </Container>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
}) {
  const styles = {
    primary: "bg-navy text-white hover:bg-honolulu",
    ghost: "border border-navy/20 text-navy hover:border-navy hover:bg-navy hover:text-white",
    light: "bg-white text-navy hover:bg-aqua",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.14em] transition-colors ${styles}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}

/** Company logo, or a clean wordmark when we don't have the artwork yet. */
export function CompanyMark({ company, className = "" }: { company: Company; className?: string }) {
  if (company.logo) {
    return (
      <Image
        src={company.logo}
        alt={company.name}
        width={240}
        height={72}
        className={`h-12 w-auto max-w-full object-contain ${className}`}
      />
    );
  }
  const [first, ...rest] = company.name.split(" ");
  return (
    <span className={`text-center font-display leading-tight text-navy ${className}`}>
      <span className="block text-xl font-bold uppercase tracking-[0.08em]">{first}</span>
      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-sky">
        {rest.join(" ")}
      </span>
    </span>
  );
}

export function CompanyCard({ company, sectorName }: { company: Company; sectorName: string }) {
  const body = (
    <>
      <div className="grid h-28 place-items-center rounded-xl bg-mist px-6">
        <CompanyMark company={company} />
      </div>
      <div className="mt-5 flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow !text-[0.65rem]">{sectorName}</p>
          <h3 className="mt-1.5 font-heading text-lg font-bold text-navy">{company.name}</h3>
        </div>
        {company.url && (
          <ArrowUpRight
            className="mt-1 h-5 w-5 shrink-0 text-slate transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky"
            aria-hidden
          />
        )}
      </div>
      <p className="mt-2 text-sm leading-relaxed text-slate">{company.description}</p>
    </>
  );
  const cls =
    "group block h-full rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky/50 hover:shadow-[0_24px_50px_-28px_rgb(15_31_77/0.4)]";
  return company.url ? (
    <a href={company.url} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
      <span className="sr-only"> (opens company website)</span>
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}
