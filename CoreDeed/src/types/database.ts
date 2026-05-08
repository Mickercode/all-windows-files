/**
 * Database type — mirrors supabase/schema.sql.
 *
 * Regenerate with:
 *   supabase gen types typescript --project-id <your-project> > src/types/database.ts
 *
 * The hand-written stubs below cover every table with enough field detail
 * for MVP auth flows and the early UI queries. When Supabase is connected,
 * regenerate and replace this file.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

type Timestamp = string;
type DateString = string;

type DeveloperRow = {
  id: string;
  name: string;
  slug: string | null;
  logo_url: string | null;
  primary_color: string | null;
  paystack_public_key: string | null;
  paystack_secret_key: string | null;
  flutterwave_public_key: string | null;
  flutterwave_secret_key: string | null;
  bank_name: string | null;
  bank_account_name: string | null;
  bank_account_number: string | null;
  created_at: Timestamp;
};

type DeveloperUserRow = {
  id: string;
  developer_id: string | null;
  full_name: string;
  email: string;
  phone: string | null;
  role: "admin" | "sales" | "accounts" | "site";
  avatar_url: string | null;
  created_at: Timestamp;
};

type BuyerRow = {
  id: string;
  developer_id: string | null;
  full_name: string;
  email: string;
  phone: string | null;
  address: string | null;
  is_diaspora: boolean;
  preferred_currency: "NGN" | "USD";
  referral_source: string | null;
  created_at: Timestamp;
};

type ProjectRow = {
  id: string;
  developer_id: string | null;
  name: string;
  location: string;
  description: string | null;
  cover_image_url: string | null;
  status: "pre_construction" | "in_construction" | "completed";
  handover_target_date: DateString | null;
  handover_current_date: DateString | null;
  total_units: number;
  cof_o_status: "not_started" | "applied" | "in_process" | "issued";
  cof_o_issued_date: DateString | null;
  created_at: Timestamp;
};

type MilestoneRow = {
  id: string;
  project_id: string | null;
  developer_id: string | null;
  name: string;
  display_order: number;
  target_date: DateString | null;
  actual_date: DateString | null;
  status: "not_started" | "in_progress" | "complete" | "delayed";
  created_at: Timestamp;
};

type UnitRow = {
  id: string;
  project_id: string | null;
  developer_id: string | null;
  unit_number: string;
  unit_type: string | null;
  size_sqm: number | null;
  floor_number: number | null;
  list_price_ngn: number;
  list_price_usd: number | null;
  status: "available" | "reserved" | "sold" | "delivered";
  floor_plan_url: string | null;
  assigned_buyer_id: string | null;
  reserved_until: Timestamp | null;
  created_at: Timestamp;
};

type PaymentScheduleRow = {
  id: string;
  unit_id: string | null;
  developer_id: string | null;
  buyer_id: string | null;
  description: string;
  amount_ngn: number;
  due_date: DateString;
  display_order: number | null;
  status: "scheduled" | "due" | "paid" | "overdue" | "waived";
  created_at: Timestamp;
};

type PaymentReceivedRow = {
  id: string;
  schedule_id: string | null;
  unit_id: string | null;
  developer_id: string | null;
  buyer_id: string | null;
  amount_ngn: number;
  payment_method: "paystack" | "bank_transfer" | "cash" | "flutterwave" | null;
  paystack_reference: string | null;
  proof_url: string | null;
  receipt_url: string | null;
  confirmed: boolean;
  paid_at: Timestamp;
  created_at: Timestamp;
};

type ConstructionUpdateRow = {
  id: string;
  project_id: string | null;
  developer_id: string | null;
  note: string | null;
  photo_urls: string[];
  milestone_id: string | null;
  submitted_by: string | null;
  published: boolean;
  published_at: Timestamp | null;
  created_at: Timestamp;
};

type MessageThreadRow = {
  id: string;
  unit_id: string | null;
  developer_id: string | null;
  buyer_id: string | null;
  status: "open" | "in_progress" | "resolved";
  assigned_to: string | null;
  sla_deadline: Timestamp | null;
  last_message_at: Timestamp | null;
  created_at: Timestamp;
};

type MessageRow = {
  id: string;
  thread_id: string | null;
  developer_id: string | null;
  sender_type: "buyer" | "developer" | null;
  sender_id: string;
  body: string;
  attachment_urls: string[];
  is_internal: boolean;
  read_at: Timestamp | null;
  created_at: Timestamp;
};

type DocumentRow = {
  id: string;
  unit_id: string | null;
  project_id: string | null;
  developer_id: string | null;
  name: string;
  category:
    | "agreement"
    | "receipt"
    | "floor_plan"
    | "approval"
    | "c_of_o"
    | "other"
    | null;
  file_url: string;
  file_size_bytes: number | null;
  uploaded_by: string | null;
  created_at: Timestamp;
};

type UnitHistoryRow = {
  id: string;
  unit_id: string | null;
  developer_id: string | null;
  action: string;
  description: string | null;
  performed_by: string | null;
  created_at: Timestamp;
};

type Table<Row> = {
  Row: Row;
  Insert: Partial<Row> & Pick<Row, keyof Row>;
  Update: Partial<Row>;
};

export type Database = {
  public: {
    Tables: {
      developers: Table<DeveloperRow>;
      developer_users: Table<DeveloperUserRow>;
      buyers: Table<BuyerRow>;
      projects: Table<ProjectRow>;
      milestones: Table<MilestoneRow>;
      units: Table<UnitRow>;
      payment_schedules: Table<PaymentScheduleRow>;
      payments_received: Table<PaymentReceivedRow>;
      construction_updates: Table<ConstructionUpdateRow>;
      message_threads: Table<MessageThreadRow>;
      messages: Table<MessageRow>;
      documents: Table<DocumentRow>;
      unit_history: Table<UnitHistoryRow>;
    };
    Views: Record<string, never>;
    Functions: {
      current_developer_id: {
        Args: Record<string, never>;
        Returns: string | null;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
