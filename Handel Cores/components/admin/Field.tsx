import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-black placeholder-gray-400 focus:outline-none focus:border-blue focus:ring-1 focus:ring-blue transition-colors";

export function Field({
  label,
  name,
  required,
  hint,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={name}
        className="block text-xs font-medium text-gray-700 uppercase tracking-wider"
      >
        {label}
        {required ? <span className="text-blue ml-1">*</span> : null}
      </label>
      {children}
      {hint ? <p className="text-xs text-gray-500 leading-relaxed">{hint}</p> : null}
    </div>
  );
}

export function TextInput(
  props: React.InputHTMLAttributes<HTMLInputElement>
) {
  const { className, ...rest } = props;
  return <input {...rest} className={cn(inputClass, className)} />;
}

export function TextArea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  const { className, ...rest } = props;
  return (
    <textarea {...rest} className={cn(inputClass, "resize-y", className)} />
  );
}

export function Select(
  props: React.SelectHTMLAttributes<HTMLSelectElement>
) {
  const { className, ...rest } = props;
  return <select {...rest} className={cn(inputClass, className)} />;
}

export function Checkbox({
  label,
  name,
  defaultChecked,
  hint,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
  hint?: string;
}) {
  return (
    <label className="flex items-start gap-2.5 cursor-pointer">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="mt-0.5 h-4 w-4 rounded border-gray-300 text-blue focus:ring-blue"
      />
      <div>
        <span className="text-sm text-black">{label}</span>
        {hint ? (
          <span className="block text-xs text-gray-500 mt-0.5">{hint}</span>
        ) : null}
      </div>
    </label>
  );
}
