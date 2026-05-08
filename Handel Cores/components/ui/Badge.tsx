import { cn } from "@/lib/utils";

type Variant = "blue" | "navy" | "lblue";

const variantClasses: Record<Variant, string> = {
  blue: "bg-blue/10 text-blue border-blue/20",
  navy: "bg-navy/10 text-navy border-navy/20",
  lblue: "bg-lblue text-navy border-navy/10",
};

export function Badge({
  text,
  variant = "blue",
  className,
}: {
  text: string;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center text-xs font-medium px-3 py-1 rounded-full border",
        variantClasses[variant],
        className
      )}
    >
      {text}
    </span>
  );
}
