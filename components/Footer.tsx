import { Container } from "@/components/Container";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t py-10 text-sm text-muted-foreground">
      <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p>
          &copy; {new Date().getFullYear()} {site.name}. Tüm hakları saklıdır.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="transition-colors hover:text-foreground"
        >
          {site.email}
        </a>
      </Container>
    </footer>
  );
}
