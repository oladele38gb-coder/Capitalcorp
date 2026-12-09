import type { Metadata } from "next";
import { CurrencyConverter } from "@/components/converter/CurrencyConverter";
import { Container, PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Currency Converter",
  description:
    "Compare exchange rates between the Naira, Dollar, Pound, Euro and over 150 other currencies.",
};

export default function ConverterPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title={
          <>
            Currency <span className="text-sky">converter</span>.
          </>
        }
        intro="Use our currency converter to compare exchange rates between more than 150 currencies."
      />
      <section className="bg-mist py-16 sm:py-24">
        <Container className="max-w-4xl">
          <CurrencyConverter />
        </Container>
      </section>
    </>
  );
}
