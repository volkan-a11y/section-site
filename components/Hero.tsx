import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="border-b bg-muted/40 py-24 sm:py-32">
      <Container className="max-w-3xl">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-primary">
          {site.name}
        </p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {site.tagline}
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">{site.description}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="#iletisim"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Projenizi konuşalım
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="#hizmetler"
            className="inline-flex items-center rounded-full border px-6 py-3 text-sm font-medium transition-colors hover:bg-card"
          >
            Hizmetlerimiz
          </Link>
        </div>
      </Container>
    </section>
  );
}
