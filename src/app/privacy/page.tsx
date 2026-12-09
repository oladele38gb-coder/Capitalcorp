import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { company } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="November 2026">
      <p>
        {company.legalName} (&ldquo;Capital Corp&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your
        privacy. This policy explains what information we collect when you use this website and how we use
        it, in line with the Nigeria Data Protection Act 2023.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Information you choose to send us, for example when you email or call us.</li>
        <li>
          Basic technical information your browser sends automatically, such as IP address, browser type
          and pages visited, which our hosting provider may log for security and performance.
        </li>
      </ul>
      <p>This website does not use advertising cookies and does not ask you to create an account.</p>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiries.</li>
        <li>To keep the website secure and working properly.</li>
        <li>To meet our legal and regulatory obligations.</li>
      </ul>
      <h2>Currency converter</h2>
      <p>
        Exchange rates are provided by a third-party data provider. We do not send any personal information to
        that provider; the amounts you enter stay in your browser.
      </p>
      <h2>Sharing</h2>
      <p>
        We do not sell your personal information. We share it only with service providers who help us run
        this website, or where the law requires us to.
      </p>
      <h2>Your rights</h2>
      <p>
        You may ask to access, correct or delete personal information we hold about you. Email{" "}
        <a href={`mailto:${company.email}`}>{company.email}</a>.
      </p>
    </LegalPage>
  );
}
