import { cn } from "@/lib/utils";

const TONES = {
  neutral: "bg-gray-100 text-gray-700",
  green: "bg-emerald-100 text-emerald-700",
  blue: "bg-blue/10 text-blue",
  amber: "bg-amber-100 text-amber-800",
  red: "bg-red-100 text-red-700",
} as const;

type Tone = keyof typeof TONES;

export function StatusPill({
  text,
  tone = "neutral",
  className,
}: {
  text: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full",
        TONES[tone],
        className
      )}
    >
      {text}
    </span>
  );
}
