import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company, nav, sectors } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Link href="/" className="inline-block" aria-label="Capital Corp, home">
            {/* Official logo, with the navy parts turned white for the dark footer */}
            <Image
              src="/brand/capital-corp-logo-light.png"
              alt="Capital Corp"
              width={2039}
              height={313}
              className="h-10 w-auto"
            />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
            A diversified investment holding company, investing across finance, technology, energy and
            real estate.
          </p>
        </div>

        <div>
          <h2 className="eyebrow !text-aqua">Company</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {[...nav, { href: "/contact", label: "Contact" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-white/75 transition-colors hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow !text-aqua">Sectors</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {sectors.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/sectors/${s.slug}`}
                  className="text-white/75 transition-colors hover:text-white"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow !text-aqua">Get in touch</h2>
          <ul className="mt-5 space-y-4 text-sm text-white/75">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden />
              <span>
                {company.address.line1}, {company.address.line2},<br />
                {company.address.city}
              </span>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="flex gap-3 hover:text-white">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden />
                <span className="break-all">{company.email}</span>
              </a>
            </li>
            <li>
              <a href={company.phoneHref} className="flex gap-3 hover:text-white">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden />
                {company.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {company.legalName}. All rights reserved.
            {company.rcNumber && <> RC {company.rcNumber}.</>}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
