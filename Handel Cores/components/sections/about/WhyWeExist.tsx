import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function WhyWeExist() {
  return (
    <Section bg="white" py="lg">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <div>
          <Eyebrow text="Why We Exist" />
          <h2 className="text-h2 max-w-sm text-black">
            Most businesses are held back by systems that were never built
            for them.
          </h2>
        </div>

        <div className="space-y-5 text-base text-body">
          <p>
            They borrowed tools from companies in different industries. They
            configured software designed for markets that work nothing like
            theirs.
          </p>
          <p>
            The result is a business that works harder than it should. Teams
            doing manually what software should be doing. Founders in the
            middle of everything because the systems can&apos;t run without
            them.
          </p>
          <p>
            Handel Cores builds the software that fixes that. Purpose-built.
            Properly engineered. Designed for the actual market.
          </p>
        </div>
      </div>
    </Section>
  );
}
