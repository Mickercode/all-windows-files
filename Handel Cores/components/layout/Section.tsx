import type { ReactNode } from "react";
import { Container } from "./Container";
import { cn } from "@/lib/utils";

type Bg = "black" | "white" | "lblue" | "navy";
type Py = "sm" | "md" | "lg" | "xl";

const bgClasses: Record<Bg, string> = {
  black: "bg-black text-white",
  white: "bg-white text-black",
  lblue: "bg-lblue text-black",
  navy: "bg-navy text-white",
};

const pyClasses: Record<Py, string> = {
  sm: "py-8 md:py-12",
  md: "py-14 md:py-20",
  lg: "py-16 md:py-28",
  xl: "py-20 md:py-36",
};

type SectionProps = {
  bg?: Bg;
  py?: Py;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
  id?: string;
};

export function Section({
  bg = "white",
  py = "lg",
  className,
  containerClassName,
  children,
  id,
}: SectionProps) {
  return (
    <section id={id} className={cn(bgClasses[bg], pyClasses[py], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
