import type {
  PaymentStatus,
  TicketStatus,
  UnitStatus,
  ProjectStatus,
} from "@/types";

export const UNIT_STATUSES = [
  "available",
  "reserved",
  "sold",
  "delivered",
] as const satisfies readonly UnitStatus[];

export const PAYMENT_STATUSES = [
  "scheduled",
  "due",
  "paid",
  "overdue",
  "waived",
] as const satisfies readonly PaymentStatus[];

export const TICKET_STATUSES = [
  "open",
  "in_progress",
  "resolved",
] as const satisfies readonly TicketStatus[];

export const PROJECT_STATUSES = [
  "pre_construction",
  "in_construction",
  "completed",
] as const satisfies readonly ProjectStatus[];

/** PRD §7.6 — construction milestones, in order from site clearing to handover. */
export const MILESTONES = [
  "Site Clearing",
  "Foundation",
  "Sub-structure",
  "Super-structure",
  "Roofing",
  "Finishing",
  "Handover Ready",
] as const;

export type MilestoneName = (typeof MILESTONES)[number];

/** PRD §7.5 — Nigerian installment patterns. `splits` is percentage-of-price. */
export type PaymentTemplateKey = "30_30_20_20" | "20_80" | "30_70" | "custom";

export const PAYMENT_TEMPLATES: {
  key: PaymentTemplateKey;
  name: string;
  description: string;
  splits: number[] | null;
}[] = [
  {
    key: "30_30_20_20",
    name: "30 / 30 / 20 / 20",
    description: "Deposit plus three equal installments",
    splits: [30, 30, 20, 20],
  },
  {
    key: "20_80",
    name: "20 / 80",
    description: "Deposit plus balance on handover",
    splits: [20, 80],
  },
  {
    key: "30_70",
    name: "30 / 70",
    description: "Deposit plus balance on handover",
    splits: [30, 70],
  },
  {
    key: "custom",
    name: "Custom",
    description: "Developer-defined schedule",
    splits: null,
  },
];

/** PRD §7.8 — first-response SLA on buyer tickets. */
export const SLA_HOURS = 48;
