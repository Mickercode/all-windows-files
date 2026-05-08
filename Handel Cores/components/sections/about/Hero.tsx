import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ABOUT_IMAGES } from "@/lib/images";

export function AboutHero() {
  return (
    <section className="relative bg-black min-h-[70vh] overflow-hidden">
      <Image
        src={ABOUT_IMAGES.hero.src}
        alt={ABOUT_IMAGES.hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 min-h-[70vh] flex flex-col">
        <div className="flex-1" />
        <Container className="pb-20">
          <h1 className="text-hero text-white max-w-4xl">
            We build software that runs businesses.
          </h1>
          <div className="w-12 h-px bg-blue mt-8" />
        </Container>
      </div>
    </section>
  );
}
