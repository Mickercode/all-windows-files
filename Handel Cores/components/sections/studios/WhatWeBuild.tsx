import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { STUDIOS_IMAGES } from "@/lib/images";

type Service = {
  number: string;
  title: string;
  body: string;
  image: { src: string; alt: string };
};

const SERVICES: Service[] = [
  {
    number: "01",
    title: "Booking and Reservation Systems",
    body: "Customers book, pay, and get confirmed automatically. No DMs. No phone calls. No double bookings.",
    image: STUDIOS_IMAGES.serviceBooking,
  },
  {
    number: "02",
    title: "Payment and Collections Systems",
    body: "Every payment tracked. Every receipt generated automatically. Your accountant opens one screen instead of three spreadsheets.",
    image: STUDIOS_IMAGES.servicePayments,
  },
  {
    number: "03",
    title: "Operations and Workflow Systems",
    body: "The internal system your team uses to run the business. Assign tasks. Track progress. See what's happening.",
    image: STUDIOS_IMAGES.serviceOps,
  },
  {
    number: "04",
    title: "Customer and Member Portals",
    body: "Your customers log in and see their orders, bookings, and payments without calling you.",
    image: STUDIOS_IMAGES.servicePortals,
  },
  {
    number: "05",
    title: "Websites and Platforms",
    body: "Not a brochure. A platform. Takes bookings, processes payments, works on every device.",
    image: STUDIOS_IMAGES.serviceWebsites,
  },
  {
    number: "06",
    title: "Dashboards and Reporting",
    body: "One screen showing what's happening in your business right now. Built for your metrics.",
    image: STUDIOS_IMAGES.serviceDashboards,
  },
];

export function WhatWeBuild() {
  return (
    <Section bg="lblue" py="lg" id="what-we-build">
      <Eyebrow text="What We Build" />
      <h2 className="text-h2 max-w-2xl text-black">
        Six things we build for businesses like yours.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
        {SERVICES.map((s) => (
          <article
            key={s.number}
            className="bg-white rounded-2xl p-8 border border-navy/5"
          >
            <div className="text-xs font-medium text-blue tracking-widest mb-4">
              {s.number}
            </div>
            <div className="relative aspect-[3/2] rounded-xl overflow-hidden mb-6">
              <Image
                src={s.image.src}
                alt={s.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
            <h3 className="text-[18px] font-medium text-black">{s.title}</h3>
            <p className="mt-3 text-sm text-body leading-relaxed">{s.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
