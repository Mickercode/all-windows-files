import { format } from "date-fns";
import { cn } from "@/lib/utils";

export interface DateDisplayProps {
  date: string | Date;
  /** date-fns format string. Default DD/MM/YYYY per PRD §11 (Nigerian format). */
  pattern?: string;
  className?: string;
}

export function DateDisplay({
  date,
  pattern = "dd/MM/yyyy",
  className,
}: DateDisplayProps) {
  const d = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) {
    return <span className={cn("text-neutral-400", className)}>—</span>;
  }
  return (
    <span className={cn("tabular-nums", className)}>{format(d, pattern)}</span>
  );
}
