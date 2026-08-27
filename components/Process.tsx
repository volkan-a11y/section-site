import { Container } from "@/components/Container";
import { steps } from "@/lib/site";

export function Process() {
  return (
    <section id="surec" className="scroll-mt-16 py-24">
      <Container>
        <h2 className="text-3xl font-semibold tracking-tight">Sürecimiz</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Dört adımda, sürprizsiz ilerleyen bir çalışma düzeni.
        </p>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border bg-card p-6">
              <span className="text-sm font-medium text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
