"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Compass } from "./Compass";
import { EASE } from "./motion";
import { sectors, type Sector, type SectorSlug } from "@/lib/content";

/** Compass heading for each card's position around the headline. */
const HEADINGS: Record<SectorSlug, number> = {
  finance: 0,
  energy: 75,
  "real-estate": 180,
  technology: 260,
};

/**
 * Card positions on the desktop "stage", in % of its width/height, traced
 * from the brief's sketch: Finance above, Technology left and a little low,
 * Energy right and a little high (taller), Real Estate below. The cards sit
 * tight around the headline so the four sectors frame it.
 */
const STAGE: Record<SectorSlug, CSSProperties> = {
  finance: { left: "35.5%", top: "0%", width: "29%", height: "30.5%" },
  technology: { left: "3%", top: "33%", width: "27.5%", height: "40%" },
  energy: { left: "69.5%", top: "19%", width: "27.5%", height: "48%" },
  "real-estate": { left: "33.5%", top: "70%", width: "33%", height: "30%" },
};

const ORDER: SectorSlug[] = ["finance", "energy", "real-estate", "technology"];

/** Where each card starts its entrance: tucked in toward the headline. */
const FROM_CENTRE: Record<SectorSlug, { x: number; y: number; rotate: number }> = {
  finance: { x: 0, y: 90, rotate: -4 },
  technology: { x: 110, y: 0, rotate: 5 },
  energy: { x: -110, y: 10, rotate: -5 },
  "real-estate": { x: 0, y: -90, rotate: 4 },
};

export function Hero() {
  const [active, setActive] = useState<SectorSlug | null>(null);
  const heading = active ? HEADINGS[active] : null;
  const bySlug = (slug: SectorSlug) => sectors.find((s) => s.slug === slug)!;

  return (
    <section className="relative isolate overflow-hidden bg-paper chart-grid" aria-labelledby="hero-title">
      {/* Desktop: the sketch, scaled as one piece so the composition never breaks */}
      <div className="hidden h-[calc(100svh-5rem-var(--bar-h,0px))] min-h-[600px] items-center justify-center px-8 py-5 lg:flex">
        <div
          className="relative aspect-[10/7] w-[min(100%,1180px,calc((max(100svh,600px)-6.5rem-var(--bar-h,0px))*10/7))] [container-type:inline-size]"
          onMouseLeave={() => setActive(null)}
        >
          {ORDER.map((slug, i) => (
            <motion.div
              key={slug}
              className="absolute"
              style={STAGE[slug]}
              initial={{ opacity: 0, scale: 0.82, ...FROM_CENTRE[slug] }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 }}
              transition={{
                delay: 0.35 + i * 0.09,
                opacity: { duration: 0.5, delay: 0.35 + i * 0.09 },
                default: { type: "spring", stiffness: 70, damping: 15, mass: 0.9 },
              }}
            >
              <SectorCard
                sector={bySlug(slug)}
                active={active === slug}
                dimmed={active !== null && active !== slug}
                onActivate={() => setActive(slug)}
                onDeactivate={() => setActive(null)}
              />
            </motion.div>
          ))}

          <div className="absolute left-[30.5%] right-[30.5%] top-[30.5%] bottom-[30%] grid place-items-center">
            <Headline heading={heading} size="5.5cqw" />
          </div>
        </div>
      </div>

      {/* Mobile / tablet: headline, then a 2×2 grid */}
      <div className="px-4 pb-12 pt-12 sm:px-8 lg:hidden">
        <div className="mx-auto max-w-xl">
          <Headline heading={heading} size="clamp(2.5rem,12vw,4.5rem)" />
        </div>
        <div className="mx-auto mt-10 grid max-w-xl grid-cols-2 gap-3 sm:gap-4">
          {(["finance", "technology", "energy", "real-estate"] as const).map((slug, i) => (
            <motion.div
              key={slug}
              className="aspect-[4/5]"
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.45 + i * 0.08 }}
            >
              <SectorCard
                sector={bySlug(slug)}
                active={false}
                dimmed={false}
                onActivate={() => setActive(slug)}
                onDeactivate={() => setActive(null)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Headline({ heading, size }: { heading: number | null; size: string }) {
  return (
    <h1
      id="hero-title"
      className="text-center font-display font-normal uppercase leading-[1.02] text-navy"
      style={{ fontSize: size }}
    >
      <span className="sr-only">Investing Across Sectors</span>
      <span aria-hidden>
        <Line delay={0.05}>Investing</Line>
        <Line delay={0.15} className="text-sky">
          Acr
          <motion.span
            className="relative mx-[0.03em] inline-block h-[0.74em] w-[0.74em] align-[-0.01em]"
            initial={{ rotate: -220, scale: 0.3, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 60, damping: 11, delay: 0.55 }}
          >
            <Compass
              heading={heading}
              ringWidth={10}
              className="absolute inset-0 h-full w-full text-sky"
              accent="var(--color-navy)"
            />
          </motion.span>
          ss
        </Line>
        <Line delay={0.25}>Sectors</Line>
      </span>
    </h1>
  );
}

/** One headline line rising out of a mask. */
function Line({ children, delay, className = "" }: { children: ReactNode; delay: number; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function SectorCard({
  sector,
  active,
  dimmed,
  onActivate,
  onDeactivate,
}: {
  sector: Sector;
  active: boolean;
  dimmed: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  return (
    <Link
      href={`/sectors/${sector.slug}`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onBlur={onDeactivate}
      className={`group relative block h-full w-full overflow-hidden rounded-[1.25rem] bg-navy-900 shadow-[0_24px_60px_-28px_rgb(15_31_77/0.55)] transition-[opacity,filter,translate,box-shadow] duration-500 ease-out-expo ${
        active ? "lg:-translate-y-1.5 lg:shadow-[0_34px_70px_-26px_rgb(15_31_77/0.7)]" : ""
      } ${dimmed ? "lg:opacity-55 lg:saturate-[0.4]" : ""}`}
    >
      <Image
        src={sector.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 30vw, 50vw"
        className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]"
        priority
      />
      {/* Flat label instead of a gradient scrim: readable on any photo */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex sm:bottom-3.5 sm:left-3.5 sm:right-auto">
        <div className="inline-flex min-w-0 items-center gap-2 rounded-full bg-white py-1.5 pl-3.5 pr-1.5 text-navy sm:gap-3 sm:pl-4">
          <h2 className="truncate font-heading text-[0.95rem] font-bold leading-none sm:text-lg">{sector.name}</h2>
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-navy text-white transition-transform duration-500 group-hover:rotate-45 sm:h-7 sm:w-7">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
