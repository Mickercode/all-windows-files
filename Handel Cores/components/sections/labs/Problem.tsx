import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LABS_IMAGES } from "@/lib/images";

export function LabsProblem() {
  return (
    <Section bg="white" py="lg">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
          <Image
            src={LABS_IMAGES.problem.src}
            alt={LABS_IMAGES.problem.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div>
          <Eyebrow text="Why Most Builds Fail" />
          <h2 className="text-h2 text-black">
            Most products fail before the first line of code.
          </h2>
          <div className="mt-6 space-y-4 text-base text-body">
            <p>
              Not because the developer was bad. Because the wrong thing got
              built.
            </p>
            <p>
              The idea made sense in a document. But nobody tested whether
              real users would pay for it. Six months later, a working
              product sits in front of a market that doesn&apos;t want it.
            </p>
          </div>
          <p className="mt-6 text-base text-black font-medium">
            Building fast is only valuable if you&apos;re building the right
            thing.
          </p>
        </div>
      </div>
    </Section>
  );
}
