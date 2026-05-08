import { cn } from "@/lib/utils";

type EyebrowProps = {
  text: string;
  light?: boolean;
  className?: string;
  as?: "div" | "span" | "p";
};

export function Eyebrow({ text, className, as: Tag = "div" }: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "text-[11px] font-medium uppercase tracking-[0.1em] text-blue mb-4",
        className
      )}
    >
      {text}
    </Tag>
  );
}
