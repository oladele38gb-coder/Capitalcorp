import type { Metadata, Viewport } from "next";
import { Aleo, Questrial, Saira } from "next/font/google";
import "flag-icons/css/flag-icons.min.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { company } from "@/lib/content";
import { MotionProvider, PageTransition } from "@/components/motion";

// Brand guide (p.8): Header 1 = Eurostile Regular, Header 2 = Aleo Bold,
// body copy = Century Gothic. Eurostile and Century Gothic are commercial
// fonts, so the stack tries the installed font first, then a free stand-in:
// Saira (extended width) for Eurostile, Questrial for Century Gothic.
const saira = Saira({
  subsets: ["latin"],
  variable: "--font-saira",
  axes: ["wdth"],
  display: "swap",
});
const aleo = Aleo({ subsets: ["latin"], weight: ["700"], variable: "--font-aleo", display: "swap" });
const questrial = Questrial({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-questrial",
  display: "swap",
});

const siteUrl = "https://capitalcorplimited.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Capital Corp | Investing across sectors",
    template: "%s | Capital Corp",
  },
  description:
    "Capital Corp is a Lagos-based diversified investment holding company investing across finance, technology, energy, marine and real estate.",
  openGraph: {
    type: "website",
    siteName: "Capital Corp",
    locale: "en_NG",
    url: siteUrl,
    images: [{ url: "/images/energy.jpg", width: 1920, height: 2559, alt: "Capital Corp" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#1b3584",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.legalName,
  url: siteUrl,
  logo: `${siteUrl}/brand/capital-corp-logo.png`,
  email: company.email,
  telephone: company.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${company.address.line1}, ${company.address.line2}`,
    addressLocality: "Victoria Island, Lagos",
    postalCode: "106104",
    addressCountry: "NG",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={`${saira.variable} ${aleo.variable} ${questrial.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>
          <AnnouncementBar />
          <Header />
          <main id="main">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
