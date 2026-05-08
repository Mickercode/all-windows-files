import { cn } from "@/lib/utils";

export type BadgeStatus =
  | "available"
  | "reserved"
  | "sold"
  | "delivered"
  | "paid"
  | "due"
  | "overdue"
  | "scheduled"
  | "waived"
  | "open"
  | "in_progress"
  | "resolved"
  | "sla_breach";

const STYLES: Record<
  BadgeStatus,
  { bg: string; fg: string; dot: string; label: string }
> = {
  available: { bg: "bg-green-100", fg: "text-green-700", dot: "bg-green-500", label: "Available" },
  reserved: { bg: "bg-amber-100", fg: "text-amber-700", dot: "bg-amber-500", label: "Reserved" },
  sold: { bg: "bg-blue-100", fg: "text-blue-700", dot: "bg-blue-500", label: "Sold" },
  delivered: { bg: "bg-gray-100", fg: "text-gray-700", dot: "bg-gray-500", label: "Delivered" },
  paid: { bg: "bg-green-100", fg: "text-green-700", dot: "bg-green-500", label: "Paid" },
  due: { bg: "bg-amber-100", fg: "text-amber-700", dot: "bg-amber-500", label: "Due" },
  overdue: { bg: "bg-red-100", fg: "text-red-700", dot: "bg-red-500", label: "Overdue" },
  scheduled: { bg: "bg-gray-100", fg: "text-gray-700", dot: "bg-gray-500", label: "Scheduled" },
  waived: { bg: "bg-gray-100", fg: "text-gray-700", dot: "bg-gray-400", label: "Waived" },
  open: { bg: "bg-blue-100", fg: "text-blue-700", dot: "bg-blue-500", label: "Open" },
  in_progress: { bg: "bg-amber-100", fg: "text-amber-700", dot: "bg-amber-500", label: "In progress" },
  resolved: { bg: "bg-green-100", fg: "text-green-700", dot: "bg-green-500", label: "Resolved" },
  sla_breach: { bg: "bg-red-100", fg: "text-red-700", dot: "bg-red-500", label: "SLA breach" },
};

export interface StatusBadgeProps {
  status: BadgeStatus;
  label?: string;
  showDot?: boolean;
  className?: string;
}

export function StatusBadge({
  status,
  label,
  showDot = true,
  className,
}: StatusBadgeProps) {
  const style = STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        style.bg,
        style.fg,
        className,
      )}
    >
      {showDot && <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />}
      {label ?? style.label}
    </span>
  );
}
