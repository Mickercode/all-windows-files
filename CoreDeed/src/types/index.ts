/**
 * CoreDeed type definitions — mirrors PRD §9 data model.
 * Multi-tenant: every entity carries developerId as partition key.
 */

// ─────────────────────────────────────────────────────────────
// Enums
// ─────────────────────────────────────────────────────────────

export type UserRole = "admin" | "sales" | "accounts" | "site" | "buyer";

export type UnitStatus = "available" | "reserved" | "sold" | "delivered";

export type PaymentStatus =
  | "scheduled"
  | "due"
  | "paid"
  | "overdue"
  | "waived";

export type TicketStatus = "open" | "in_progress" | "resolved";

export type ProjectStatus =
  | "pre_construction"
  | "in_construction"
  | "completed";

export type MilestoneStatus =
  | "not_started"
  | "in_progress"
  | "complete"
  | "delayed";

export type PaymentMethod =
  | "paystack"
  | "flutterwave"
  | "bank_transfer"
  | "cash";

export type Currency = "NGN" | "USD";

export type DocumentType =
  | "sales_agreement"
  | "receipt"
  | "floor_plan"
  | "approval"
  | "c_of_o"
  | "other";

export type CofOStatus = "not_started" | "applied" | "in_process" | "issued";

// ─────────────────────────────────────────────────────────────
// Tenant
// ─────────────────────────────────────────────────────────────

export interface Developer {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  primaryColor: string;
  domain?: string;
  paymentConfig?: {
    paystackPublicKey?: string;
    flutterwavePublicKey?: string;
    bankName?: string;
    bankAccountName?: string;
    bankAccountNumber?: string;
  };
  createdAt: string;
}

export interface DeveloperUser {
  id: string;
  developerId: string;
  fullName: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
}

// ─────────────────────────────────────────────────────────────
// Core sellable assets
// ─────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  developerId: string;
  name: string;
  location: string;
  description?: string;
  coverImageUrl?: string;
  status: ProjectStatus;
  totalUnits: number;
  unitsAvailable: number;
  unitsReserved: number;
  unitsSold: number;
  unitsDelivered: number;
  handoverTargetDate: string;
  handoverCurrentDate: string;
  handoverHistory: HandoverDateChange[];
  cofOStatus: CofOStatus;
  cofOIssuedDate?: string;
  createdAt: string;
}

export interface HandoverDateChange {
  from: string;
  to: string;
  reason: string;
  changedAt: string;
  changedByUserId: string;
}

export interface Unit {
  id: string;
  projectId: string;
  developerId: string;
  number: string;
  type: string;
  sizeSqm: number;
  listPriceNgn: number;
  listPriceUsd?: number;
  status: UnitStatus;
  floorPlanUrl?: string;
  features: string[];
  assignedBuyerId?: string;
  messageThreadId?: string;
  reservedUntil?: string;
  createdAt: string;
}

export interface UnitHistoryEntry {
  id: string;
  unitId: string;
  event: string;
  actorUserId: string;
  details?: Record<string, unknown>;
  occurredAt: string;
}

// ─────────────────────────────────────────────────────────────
// Buyers
// ─────────────────────────────────────────────────────────────

export interface Buyer {
  id: string;
  developerId: string;
  fullName: string;
  phone: string;
  email: string;
  address?: string;
  isDiaspora: boolean;
  preferredCurrency: Currency;
  referralSource?: string;
  kycDocumentIds: string[];
  unitIds: string[];
  totalPaidNgn: number;
  totalOutstandingNgn: number;
  createdAt: string;
}

// ─────────────────────────────────────────────────────────────
// Payments
// ─────────────────────────────────────────────────────────────

export interface PaymentSchedule {
  id: string;
  unitId: string;
  developerId: string;
  order: number;
  label: string;
  purpose: "deposit" | "installment" | "final" | "other";
  amount: number;
  currency: Currency;
  dueDate: string;
  status: PaymentStatus;
}

export interface PaymentReceived {
  id: string;
  unitId: string;
  developerId: string;
  scheduleId?: string;
  amount: number;
  currency: Currency;
  method: PaymentMethod;
  receivedAt: string;
  receiptUrl?: string;
  proofUrl?: string;
  reference?: string;
  verified: boolean;
  verifiedByUserId?: string;
}

// ─────────────────────────────────────────────────────────────
// Construction
// ─────────────────────────────────────────────────────────────

export interface Milestone {
  id: string;
  projectId: string;
  developerId: string;
  name: string;
  order: number;
  status: MilestoneStatus;
  targetDate: string;
  actualDate?: string;
  dateChangeHistory: MilestoneDateChange[];
}

export interface MilestoneDateChange {
  from: string;
  to: string;
  reason: string;
  changedAt: string;
  changedByUserId: string;
}

export interface ConstructionUpdate {
  id: string;
  projectId: string;
  developerId: string;
  authorUserId: string;
  publishedAt: string;
  note: string;
  photoUrls: string[];
  milestoneId?: string;
  published: boolean;
}

// ─────────────────────────────────────────────────────────────
// Messaging / Tickets
// ─────────────────────────────────────────────────────────────

export interface MessageThread {
  id: string;
  developerId: string;
  unitId: string;
  buyerId: string;
  status: TicketStatus;
  assignedToUserId?: string;
  slaBreachAt?: string;
  lastMessageAt: string;
  createdAt: string;
}

export interface Message {
  id: string;
  threadId: string;
  senderId: string;
  senderType: "buyer" | "developer";
  body: string;
  attachmentUrls: string[];
  isInternalNote: boolean;
  createdAt: string;
}

// ─────────────────────────────────────────────────────────────
// Documents
// ─────────────────────────────────────────────────────────────

export interface Document {
  id: string;
  developerId: string;
  projectId?: string;
  unitId?: string;
  name: string;
  type: DocumentType;
  url: string;
  version: number;
  uploadedByUserId: string;
  uploadedAt: string;
}
