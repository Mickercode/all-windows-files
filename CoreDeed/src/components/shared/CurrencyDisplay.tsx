import { cn } from "@/lib/utils";
import type { Currency } from "@/types";

export interface CurrencyDisplayProps {
  amount: number;
  currency?: Currency;
  className?: string;
  /** Render with decimals even when the value is a whole number. Default: false. */
  showDecimals?: boolean;
}

const SYMBOLS: Record<Currency, string> = {
  NGN: "₦",
  USD: "$",
};

export function CurrencyDisplay({
  amount,
  currency = "NGN",
  className,
  showDecimals = false,
}: CurrencyDisplayProps) {
  const formatted = new Intl.NumberFormat("en-NG", {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount);

  return (
    <span className={cn("font-mono tabular-nums", className)}>
      {SYMBOLS[currency]}
      {formatted}
    </span>
  );
}
