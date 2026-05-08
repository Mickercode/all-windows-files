import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HOME_IMAGES } from "@/lib/images";

export function WhyAndCTA() {
  return (
    <section className="bg-black py-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="w-12 h-px bg-blue mb-8" />
            <Eyebrow text="Why It Works" />
            <h2 className="text-h2 text-white max-w-md">
              Most software is built for someone else&apos;s business.
            </h2>
            <p className="mt-6 text-base text-white/50 max-w-md">
              Off-the-shelf tools are designed for the average business in the
              average market. If your business is in Nigeria, if your customers
              pay by bank transfer, if your team runs on WhatsApp, the
              template doesn&apos;t fit.
            </p>
            <p className="mt-4 text-base text-white/50 max-w-md">
              We build software that fits. Because we start with how your
              business actually works.
            </p>
            <p className="mt-4 text-base text-white font-medium max-w-md">
              We use AI to build it faster than any traditional agency. Not as
              a gimmick. Because your market window doesn&apos;t wait.
            </p>
          </div>

          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src={HOME_IMAGES.whyItWorks.src}
              alt={HOME_IMAGES.whyItWorks.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="border-t border-white/10 pt-20 mt-20 max-w-2xl mx-auto text-center">
          <h2 className="text-h2 text-white">
            Your operations problem has a solution.
          </h2>
          <p className="text-large text-white/50 mt-4">
            It starts with a 30-minute conversation.
          </p>
          <div className="mt-10 flex gap-4 justify-center">
            <Button variant="primary" size="lg" href="/contact">
              Let&apos;s talk about your business
            </Button>
          </div>
          <p className="mt-4 text-sm text-white/30">
            We respond to every enquiry within 24 hours.
          </p>
        </div>
      </Container>
    </section>
  );
}
