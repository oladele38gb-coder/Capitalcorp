import Link from "next/link";
import { CompanyMark } from "./ui";
import type { Company } from "@/lib/content";

/**
 * Portfolio logos scrolling in an endless line, with no boxes around them.
 * The list is rendered twice so the loop is seamless; the copy is hidden from
 * screen readers. Pauses on hover/focus; stands still for reduced motion.
 */
/** Wide, heavy wordmarks look bigger than the rest at the same height, so they get a smaller one. */
const OPTICAL: Record<string, string> = {
  swiftbanq: "!h-6 sm:!h-8",
};

export function LogoMarquee({ companies }: { companies: Company[] }) {
  const row = (copy: boolean) =>
    companies.map((c) => (
      <li key={`${c.id}-${copy}`} aria-hidden={copy || undefined} className="shrink-0 px-8 sm:px-14">
        <Link
          href="/portfolio"
          tabIndex={copy ? -1 : undefined}
          className="flex h-16 items-center opacity-80 transition-opacity duration-300 hover:opacity-100"
        >
          <CompanyMark company={c} className={OPTICAL[c.id] ?? "!h-10 sm:!h-12"} />
        </Link>
      </li>
    ));

  return (
    <div className="marquee mt-14 overflow-hidden">
      <ul className="marquee-track flex w-max items-center">
        {row(false)}
        {row(true)}
      </ul>
    </div>
  );
}
