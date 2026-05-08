import { Container } from "@/components/layout/Container";

export function ContactHero() {
  return (
    <section className="bg-black py-28">
      <Container>
        <div className="w-12 h-px bg-blue mb-8" />
        <h1 className="text-hero text-white">Let&apos;s talk.</h1>
        <p className="mt-4 text-large text-white/50 max-w-lg">
          Not a sales call. A real conversation about whether we&apos;re the
          right fit.
        </p>
      </Container>
    </section>
  );
}
