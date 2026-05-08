import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ABOUT_IMAGES } from "@/lib/images";
import type { TeamMember } from "@/lib/payload";

const MERCY_LINKEDIN = "https://www.linkedin.com/in/mercy-adeleye";

export function HumansOfCores({ team }: { team: TeamMember[] }) {
  return (
    <Section bg="black" py="lg">
      <Eyebrow text="Humans of the Cores" />
      <h2 className="text-h2 text-white">The people who do the work.</h2>
      <p className="mt-4 text-base text-white/50 max-w-xl">
        Handel Cores is built on the belief that the quality of the team is
        the quality of everything that comes out of it.
      </p>

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start pb-16 border-b border-white/10">
        <div className="max-w-xs">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-white/5">
            <Image
              src={ABOUT_IMAGES.mercy.src}
              alt={ABOUT_IMAGES.mercy.alt}
              fill
              sizes="(max-width: 1024px) 80vw, 30vw"
              className="object-cover"
            />
          </div>
          <div className="mt-4 text-base font-medium text-white">
            Mercy Adeleye
          </div>
          <div className="text-sm text-blue">Principal Consultant</div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-h3 text-white">Mercy Adeleye</h3>
          <div className="text-blue text-sm mt-1 mb-6">
            Principal Consultant, Handel Cores
          </div>
          <p className="text-base text-white/50">
            Mercy leads Handel Cores with a focus on what actually matters:
            solving the right problem, building the right system, and making
            sure the work reflects the standard the name was built on.
          </p>
          <a
            href={MERCY_LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block text-blue text-sm hover:underline underline-offset-4"
          >
            Connect on LinkedIn
          </a>
        </div>
      </div>

      {team.length > 0 ? (
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {team.map((m) => (
            <div key={m.slug}>
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-white/5">
                {m.photo ? (
                  <Image
                    src={m.photo.src}
                    alt={m.photo.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover"
                  />
                ) : null}
              </div>
              <div className="text-sm font-medium text-white mt-3">
                {m.name}
              </div>
              <div className="text-xs text-white/40 mt-1">{m.role}</div>
              {m.statement ? (
                <div className="text-xs text-white/30 mt-1 italic">
                  {m.statement}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-16 text-sm text-white/40 max-w-xl">
          More of the team will be introduced here as profiles are written
          up. We&apos;d rather show real people in real moments than rush
          stand-in headshots.
        </p>
      )}
    </Section>
  );
}
