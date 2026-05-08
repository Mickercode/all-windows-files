import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WORK_IMAGES } from "@/lib/images";

export function WorkHero() {
  return (
    <section className="relative bg-black overflow-hidden">
      <Image
        src={WORK_IMAGES.hero.src}
        alt={WORK_IMAGES.hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 py-28">
        <Container>
          <div className="w-12 h-px bg-blue mb-8" />
          <Eyebrow text="Our Work" />
          <h1 className="text-hero text-white">The work.</h1>
          <p className="mt-4 text-large text-white/50 max-w-xl">
            Every project started with a real problem. Every one ends with a
            system that runs.
          </p>
        </Container>
      </div>
    </section>
  );
}
