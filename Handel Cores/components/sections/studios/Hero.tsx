import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { STUDIOS_IMAGES } from "@/lib/images";

export function StudiosHero() {
  return (
    <section className="relative bg-black min-h-[70vh] overflow-hidden">
      <Image
        src={STUDIOS_IMAGES.hero.src}
        alt={STUDIOS_IMAGES.hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 min-h-[70vh] flex flex-col">
        <div className="flex-1" />
        <Container className="pb-20">
          <div className="w-12 h-px bg-blue mb-8" />
          <Eyebrow text="Core Studios" />
          <h1 className="text-hero text-white max-w-3xl">
            Your operation is running on chaos.
          </h1>
          <p className="mt-4 text-large text-white/60 max-w-xl">
            We fix that.
          </p>
          <div className="mt-10">
            <Button variant="primary" size="lg" href="#intake">
              Tell us what&apos;s broken
            </Button>
          </div>
        </Container>
      </div>
    </section>
  );
}
