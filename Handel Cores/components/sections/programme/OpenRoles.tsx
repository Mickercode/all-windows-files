import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Role } from "@/lib/payload";

export function OpenRoles({ roles }: { roles: Role[] }) {
  return (
    <Section bg="white" py="md">
      <Eyebrow text="Current Openings" />
      <h2 className="text-h2 text-black">Current cohort openings.</h2>

      {roles.length === 0 ? (
        <p className="mt-10 text-base text-body max-w-2xl">
          No roles open right now. Check back soon, or send a speculative
          application below and tell us how you&apos;d add value.
        </p>
      ) : (
        <ul className="mt-10">
          {roles.map((role) => (
            <li
              key={role.slug}
              className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 py-6 border-b border-gray-100"
            >
              <div>
                <div className="text-[17px] font-medium text-black">
                  {role.title}
                </div>
                <div className="text-sm text-body mt-1">{role.product}</div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-navy font-medium">
                  {role.stipend}
                </span>
                <Link
                  href={`#apply?role=${role.slug}`}
                  className="inline-flex items-center justify-center rounded-lg border border-navy/20 hover:border-navy/40 text-navy font-medium transition-colors duration-150 px-4 py-2 text-sm"
                >
                  Apply
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
