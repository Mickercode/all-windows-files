import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { STUDIOS_IMAGES } from "@/lib/images";

const STEPS = [
  {
    number: "01",
    title: "Discovery",
    body: "We understand your business before we touch software.",
  },
  {
    number: "02",
    title: "Mapping",
    body: "We map how your business works. Where technology should replace manual effort.",
  },
  {
    number: "03",
    title: "Design",
    body: "You see every screen and flow before a line of code is written.",
  },
  {
    number: "04",
    title: "Build",
    body: "We build fast. Production-quality in timelines traditional agencies can't match.",
  },
  {
    number: "05",
    title: "Test",
    body: "We test under real conditions. We find the problems before your customers do.",
  },
  {
    number: "06",
    title: "Launch and Stay",
    body: "We deploy and we stay through the first iteration cycle.",
  },
];

export function HowWeWork() {
  return (
    <Section bg="white" py="lg" id="how-we-work">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <div>
          <Eyebrow text="How We Work" />
          <h2 className="text-h2 text-black">Six steps. No surprises.</h2>

          <ol className="mt-10 space-y-8">
            {STEPS.map((step) => (
              <li key={step.number}>
                <div className="text-xs text-blue tracking-widest font-medium">
                  {step.number}
                </div>
                <h3 className="text-[17px] font-medium text-black mt-1">
                  {step.title}
                </h3>
                <p className="text-sm text-body mt-2 max-w-sm">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:sticky lg:top-28">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image
              src={STUDIOS_IMAGES.howWeWork.src}
              alt={STUDIOS_IMAGES.howWeWork.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
