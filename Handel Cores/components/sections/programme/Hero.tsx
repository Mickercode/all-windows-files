import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PROGRAMME_IMAGES } from "@/lib/images";

export function ProgrammeHero() {
  return (
    <section className="relative bg-black min-h-[70vh] overflow-hidden">
      <Image
        src={PROGRAMME_IMAGES.hero.src}
        alt={PROGRAMME_IMAGES.hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 min-h-[70vh] flex flex-col">
        <div className="flex-1" />
        <Container className="pb-20">
          <div className="w-12 h-px bg-blue mb-8" />
          <Eyebrow text="Core Labs Internship Programme" />
          <h1 className="text-hero text-white">
            Stop learning about building.
          </h1>
          <p className="mt-2 text-3xl sm:text-4xl md:text-[36px] text-white/50 leading-[1.1]">
            Start building.
          </p>
          <p className="mt-6 text-base text-white/50 max-w-xl">
            Placed on live products with real users and real consequences.
            You don&apos;t shadow someone else&apos;s work. You own a piece
            of ours.
          </p>
          <div className="mt-10">
            <Button variant="primary" size="lg" href="#apply">
              Apply for the current cohort
            </Button>
          </div>
        </Container>
      </div>
    </section>
  );
}
