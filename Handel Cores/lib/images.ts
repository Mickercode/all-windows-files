// Central catalog of photography used across the site.
//
// Photos live under /public/images/{section}/{slot}.png and are served from
// the project itself. Drop your sourced photo at the matching path below
// and Next/Image will pick it up.
//
// `alt` is required by Next/Image and read by screen readers. Keep it
// honest and specific to the photo, not decorative.
//
// Project / case study imagery is CMS-managed via Payload. Do not add it here.

type Img = { src: string; alt: string };

export const HOME_IMAGES: Record<
  | "hero"
  | "problem"
  | "whyItWorks",
  Img
> = {
  hero: {
    src: "/images/home/hero.png",
    alt: "A Lagos business owner at his desk late at night, head in hand, with WhatsApp open on one laptop and a spreadsheet on another",
  },
  problem: {
    src: "/images/home/problem.png",
    alt: "Split image: a phone showing a WhatsApp business chat with 847 unread messages on the left, a clean booking dashboard on a laptop on the right",
  },
  whyItWorks: {
    src: "/images/home/why-it-works.png",
    alt: "Two members of the Handel Cores team working side by side on laptops, code visible on one screen and a layout on the other",
  },
};

export const STUDIOS_IMAGES: Record<
  | "hero"
  | "howWeWork"
  | "serviceBooking"
  | "servicePayments"
  | "serviceOps"
  | "servicePortals"
  | "serviceWebsites"
  | "serviceDashboards",
  Img
> = {
  hero: {
    src: "/images/studios/hero.png",
    alt: "A Lagos operations desk: stacks of invoices and delivery receipts, a calculator showing a running total, a notebook of customer balances, and a Lagos street map",
  },
  howWeWork: {
    src: "/images/studios/how-we-work.png",
    alt: "Three people gathered at a whiteboard mapping a workflow, one writing while the others discuss",
  },
  serviceBooking: {
    src: "/images/studios/service-booking.png",
    alt: "An open paper appointment diary covered in handwritten bookings, callbacks, and corrections",
  },
  servicePayments: {
    src: "/images/studios/service-payments.png",
    alt: "A printed bank statement next to a handwritten monthly payments tracker, with a calculator on top and a PAID stamp",
  },
  serviceOps: {
    src: "/images/studios/service-ops.png",
    alt: "Two team members coordinating work at a shared desk, with a project plan on the board behind them",
  },
  servicePortals: {
    src: "/images/studios/service-portals.png",
    alt: "A customer in Lagos checking her order on her phone outside a street-front shop",
  },
  serviceWebsites: {
    src: "/images/studios/service-websites.png",
    alt: "A laptop on a working desk showing a clean business website",
  },
  serviceDashboards: {
    src: "/images/studios/service-dashboards.png",
    alt: "A live business dashboard showing revenue, expenses, transactions, and growth charts",
  },
};

export const WORK_IMAGES: Record<"hero", Img> = {
  hero: {
    src: "/images/work/hero.png",
    alt: "An overhead shot of a working desk: laptop open to code, a notepad of wireframe sketches, a paper agreement, and a coffee cup",
  },
};

export const LABS_IMAGES: Record<
  | "hero"
  | "problem",
  Img
> = {
  hero: {
    src: "/images/labs/hero.png",
    alt: "A founder at a whiteboard mid-thinking, marker in hand, ideas half-drawn",
  },
  problem: {
    src: "/images/labs/problem.png",
    alt: "Evidence of products that did not survive: dead business cards, a domain-expired browser, a printed product spec covered in red corrections",
  },
};

export const PROGRAMME_IMAGES: Record<"hero" | "whatYouGet", Img> = {
  hero: {
    src: "/images/programme/hero.png",
    alt: "Young Lagos professionals working at laptops in a Yaba co-working space, collaborative energy",
  },
  whatYouGet: {
    src: "/images/programme/what-you-get.png",
    alt: "A senior reviewing code with a junior on a laptop, pointing at the editor",
  },
};

export const ABOUT_IMAGES: Record<"hero" | "mercy", Img> = {
  hero: {
    src: "/images/about/hero.png",
    alt: "The Handel Cores team working together in a Lagos co-working space, multiple laptops, screens showing real work",
  },
  mercy: {
    src: "/images/about/mercy.jpeg",
    alt: "Mercy Adeleye, Principal Consultant at Handel Cores",
  },
};

export const NOT_FOUND_IMAGE: Img = {
  src: "/images/not-found/lagos-street.png",
  alt: "A Lagos street at dusk with motion-blurred motorbikes and a person standing in the middle holding a phone",
};
