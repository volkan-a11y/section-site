import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/Container";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section id="iletisim" className="scroll-mt-16 border-t bg-muted/40 py-24">
      <Container className="max-w-3xl text-center">
        <h2 className="text-3xl font-semibold tracking-tight">İletişim</h2>
        <p className="mt-4 text-muted-foreground">
          Projenizi anlatın, birlikte nasıl ilerleyebileceğimizi konuşalım.
        </p>

        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          <li className="rounded-2xl border bg-card p-6">
            <Mail className="mx-auto h-5 w-5 text-primary" aria-hidden />
            <a
              href={`mailto:${site.email}`}
              className="mt-3 block text-sm transition-colors hover:text-primary"
            >
              {site.email}
            </a>
          </li>
          <li className="rounded-2xl border bg-card p-6">
            <Phone className="mx-auto h-5 w-5 text-primary" aria-hidden />
            <a
              href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
              className="mt-3 block text-sm transition-colors hover:text-primary"
            >
              {site.phone}
            </a>
          </li>
          <li className="rounded-2xl border bg-card p-6">
            <MapPin className="mx-auto h-5 w-5 text-primary" aria-hidden />
            <p className="mt-3 text-sm">{site.address}</p>
          </li>
        </ul>
      </Container>
    </section>
  );
}
