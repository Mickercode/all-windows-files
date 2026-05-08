import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HOME_IMAGES } from "@/lib/images";

const PROOF_ITEMS = [
  "4 live products",
  "AI-native team",
  "Ships fast",
  "Lagos and beyond",
];

export function Hero() {
  return (
    <section className="relative bg-black min-h-screen overflow-hidden">
      <Image
        src={HOME_IMAGES.hero.src}
        alt={HOME_IMAGES.hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 min-h-screen flex flex-col">
        <div className="flex-1" />

        <Container className="pb-20 lg:pb-28">
          <div className="w-12 h-px bg-blue mb-8" />
          <Eyebrow text="Handel Cores" />
          <h1 className="max-w-4xl text-display text-white">
            You&apos;ve outgrown WhatsApp and spreadsheets.
          </h1>
          <p className="mt-6 max-w-xl text-large text-white/60 font-normal">
            We build what comes next.
          </p>
          <p className="mt-6 max-w-xl text-base text-white/50 leading-relaxed">
            Your business is growing. Your operations haven&apos;t kept up.
            Everything still runs on group chats, manual follow-ups, and you
            being in the middle of it all. We fix that.
          </p>
          <div className="mt-10 flex gap-4 flex-wrap">
            <Button variant="primary" size="lg" href="/contact">
              Start a Project
            </Button>
            <Button variant="outline" size="lg" href="/work">
              See What We&apos;ve Built
            </Button>
          </div>

          <div className="mt-20 pt-8 border-t border-white/10">
            <div className="flex flex-wrap gap-y-3">
              {PROOF_ITEMS.map((item, i) => (
                <span
                  key={item}
                  className={
                    "text-sm text-white/40 pr-8" +
                    (i < PROOF_ITEMS.length - 1
                      ? " border-r border-white/10"
                      : "")
                  }
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
