import type { ReactNode } from "react";
import { Container, PageHeader } from "./ui";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} intro={`Last updated ${updated}`} />
      <section className="py-16 sm:py-24">
        <Container className="max-w-3xl">
          {/* TODO(client): replace with the legal team's approved wording before launch. */}
          <div className="space-y-5 text-[1.02rem] leading-relaxed text-ink [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-navy [&_a]:text-honolulu [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
            {children}
          </div>
        </Container>
      </section>
    </>
  );
}
