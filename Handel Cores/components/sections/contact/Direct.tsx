import { Mail, MapPin, Phone } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GeneralEnquiryForm } from "./GeneralEnquiryForm";

const CONTACTS = [
  {
    icon: Mail,
    value: "hello@handlecores.com",
    label: "Email",
    href: "mailto:hello@handelcores.com",
  },
  {
    icon: Phone,
    value: "+234 7079657189",
    label: "WhatsApp or call",
    href: "tel:+2347079657189",
  },
  {
    icon: MapPin,
    value: "Lagos, Nigeria",
    label: "Where we operate",
    href: null,
  },
];

const SOCIAL_LINKS = [
  {
    href: "https://www.linkedin.com/company/handelcores",
    label: "LinkedIn",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
        className="h-5 w-5"
      >
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.5 0h4.37v1.92h.06c.61-1.15 2.1-2.37 4.33-2.37 4.63 0 5.48 3.05 5.48 7.02V22h-4.56v-6.27c0-1.5-.03-3.42-2.08-3.42-2.08 0-2.4 1.62-2.4 3.3V22H7.72V8z" />
      </svg>
    ),
  },
  {
    href: "https://x.com/handelcores",
    label: "X",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
        className="h-5 w-5"
      >
        <path d="M18.244 2H21.5l-7.5 8.57L22.8 22h-6.84l-5.36-6.98L4.4 22H1.14l8.02-9.17L1 2h6.98l4.84 6.4L18.24 2zm-1.2 18h1.9L7.04 4H5.04l12 16z" />
      </svg>
    ),
  },
  {
    href: "https://instagram.com/handelcores",
    label: "Instagram",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
        className="h-5 w-5"
      >
        <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.05-.41-2.22C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41C8.42 2.21 8.8 2.2 12 2.2zm0 1.8c-3.14 0-3.51.01-4.75.07-1.02.05-1.57.22-1.94.36-.49.19-.84.42-1.21.79-.37.37-.6.72-.79 1.21-.14.37-.31.92-.36 1.94C3.01 8.49 3 8.86 3 12s.01 3.51.07 4.75c.05 1.02.22 1.57.36 1.94.19.49.42.84.79 1.21.37.37.72.6 1.21.79.37.14.92.31 1.94.36 1.24.06 1.61.07 4.75.07s3.51-.01 4.75-.07c1.02-.05 1.57-.22 1.94-.36.49-.19.84-.42 1.21-.79.37-.37.6-.72.79-1.21.14-.37.31-.92.36-1.94.06-1.24.07-1.61.07-4.75s-.01-3.51-.07-4.75c-.05-1.02-.22-1.57-.36-1.94a3.25 3.25 0 00-.79-1.21 3.25 3.25 0 00-1.21-.79c-.37-.14-.92-.31-1.94-.36C15.51 4.01 15.14 4 12 4zm0 3.08A4.92 4.92 0 1116.92 12 4.92 4.92 0 0112 7.08zm0 8.12A3.2 3.2 0 1015.2 12 3.2 3.2 0 0012 15.2zm6.28-8.35a1.16 1.16 0 11-1.16-1.16 1.16 1.16 0 011.16 1.16z" />
      </svg>
    ),
  },
];

export function Direct() {
  return (
    <Section bg="lblue" py="lg">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        <div>
          <Eyebrow text="Direct" />
          <h2 className="text-h2 text-black">Reach us directly.</h2>

          <ul className="mt-10 space-y-6">
            {CONTACTS.map((c) => {
              const Icon = c.icon;
              const inner = (
                <>
                  <Icon
                    className="h-5 w-5 text-blue flex-shrink-0 mt-1"
                    aria-hidden
                  />
                  <div>
                    <div className="text-base text-black font-medium">
                      {c.value}
                    </div>
                    <div className="text-sm text-body mt-0.5">{c.label}</div>
                  </div>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      className="flex gap-4 items-start hover:opacity-80 transition-opacity"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex gap-4 items-start">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-10 flex gap-4">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="bg-white rounded-lg p-3 border border-navy/10 hover:border-navy/30 text-navy transition-colors duration-150"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-navy/10">
          <Eyebrow text="General Enquiries" />
          <p className="text-sm text-body mb-6">
            Press, partnerships, or anything that doesn&apos;t fit the three
            paths above.
          </p>
          <GeneralEnquiryForm />
        </div>
      </div>
    </Section>
  );
}
