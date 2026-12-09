import { Compass } from "@/components/Compass";
import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="chart-grid py-28 sm:py-36">
      <Container className="flex flex-col items-center text-center">
        <Compass className="h-28 w-28 text-navy" />
        <p className="eyebrow mt-8">404</p>
        <h1 className="mt-3 font-display text-4xl font-normal text-navy sm:text-5xl">Off the chart</h1>
        <p className="mt-4 max-w-md text-slate">
          We couldn&rsquo;t find that page. Let&rsquo;s get you back on course.
        </p>
        <div className="mt-8">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
