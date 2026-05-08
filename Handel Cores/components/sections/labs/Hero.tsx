import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LABS_IMAGES } from "@/lib/images";

export function LabsHero() {
  return (
    <section className="relative bg-black min-h-[70vh] overflow-hidden">
      <Image
        src={LABS_IMAGES.hero.src}
        alt={LABS_IMAGES.hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 min-h-[70vh] flex flex-col">
        <div className="flex-1" />
        <Container className="pb-20">
          <div className="w-12 h-px bg-blue mb-8" />
          <Eyebrow text="Core Labs" />
          <h1 className="text-hero text-white">You have an idea.</h1>
          <p className="mt-2 text-h3 text-white/60">
            We build it properly.
          </p>
          <p className="mt-6 text-base text-white/50 max-w-xl">
            From the first question about whether the idea is viable to the
            moment real users are depending on it.
          </p>
        </Container>
      </div>
    </section>
  );
}
