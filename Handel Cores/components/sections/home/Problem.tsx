import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HOME_IMAGES } from "@/lib/images";

export function Problem() {
  return (
    <Section bg="white" py="lg">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <div>
          <Eyebrow text="The Problem" />
          <h2 className="text-h2 max-w-sm text-black">
            Your team is busy.
            <br />
            Your business is still slow.
          </h2>
          <p className="mt-6 text-large text-body max-w-sm">
            That gap has a name. It&apos;s a systems problem.
          </p>
          <p className="mt-4 text-base text-body max-w-md">
            When the business was small, informal tools worked. WhatsApp held
            the bookings. Excel tracked the money. You remembered everything
            else.
          </p>
          <p className="mt-4 text-base text-body max-w-md">
            Then you grew. And those same tools became the ceiling.
          </p>
          <p className="mt-4 text-base text-body max-w-md">
            Your team builds workarounds. Customers wait longer than they
            should. You spend your day answering questions your software
            should be answering. Every new hire makes the chaos bigger, not
            smaller.
          </p>
          <p className="mt-4 text-base font-medium text-black">
            That&apos;s what we solve.
          </p>
        </div>

        <figure>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src={HOME_IMAGES.problem.src}
              alt={HOME_IMAGES.problem.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <figcaption className="text-sm text-body mt-3">
            The difference between a business that runs on group chats and
            one that runs on software.
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}
