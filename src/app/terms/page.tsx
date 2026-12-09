import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/lib/content";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="November 2026">
      <p>
        By using this website you agree to these terms. If you do not agree, please do not use the site.
      </p>
      <h2>Information only</h2>
      <p>
        Content on this website is provided for general information about {company.legalName} and its
        portfolio. It is not investment, financial, legal or tax advice, and it is not an offer or
        solicitation to buy or sell any security or financial product.
      </p>
      <h2>Exchange rates</h2>
      <p>
        Rates shown in the currency converter are indicative mid-market rates from a third-party provider.
        They may be delayed and are not rates at which Capital Corp or any portfolio company will transact.
      </p>
      <h2>Third-party websites</h2>
      <p>
        Links to portfolio companies and other websites are provided for convenience. We are not responsible
        for their content.
      </p>
      <h2>Intellectual property</h2>
      <p>
        The Capital Corp name, compass logo and website content belong to {company.legalName} and may not be
        used without permission.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${company.email}`}>{company.email}</a>.
      </p>
    </LegalPage>
  );
}
