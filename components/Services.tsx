import {
  Code,
  Gauge,
  Layout,
  LineChart,
  PenTool,
  ShieldCheck,
  type LucideIcon
} from "lucide-react";
import { Container } from "@/components/Container";
import { services } from "@/lib/site";

const icons: Record<(typeof services)[number]["icon"], LucideIcon> = {
  Layout,
  Code,
  PenTool,
  LineChart,
  ShieldCheck,
  Gauge
};

export function Services() {
  return (
    <section id="hizmetler" className="scroll-mt-16 py-24">
      <Container>
        <h2 className="text-3xl font-semibold tracking-tight">Hizmetlerimiz</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Fikir aşamasından yayına kadar ihtiyacınız olan tüm adımları tek bir
          ekiple yürütüyoruz.
        </p>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <li
                key={service.title}
                className="rounded-2xl border bg-card p-6 transition-shadow hover:shadow-sm"
              >
                <Icon className="h-6 w-6 text-primary" aria-hidden />
                <h3 className="mt-4 text-lg font-medium">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
