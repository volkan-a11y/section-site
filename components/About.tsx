import { Container } from "@/components/Container";
import { stats } from "@/lib/site";

export function About() {
  return (
    <section id="hakkimizda" className="scroll-mt-16 border-y bg-muted/40 py-24">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Hakkımızda</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            SECTION, kurumların dijital ürünlerini tasarlayan ve geliştiren bir
            ekiptir. İşe her zaman problemi anlamakla başlar; ölçülebilir,
            sürdürülebilir ve bakımı kolay çözümler üretiriz.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Küçük ekipler halinde, şeffaf bir süreçle çalışırız. Her sprint
            sonunda çalışan bir sürüm görür, yönü birlikte belirleriz.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border bg-card p-6">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
