import Image from "next/image";

type LoaderProps = {
  fullScreen?: boolean;
  label?: string;
};

export function Loader({ fullScreen = true, label }: LoaderProps) {
  const wrapperClass = fullScreen
    ? "fixed inset-0 z-[70] flex items-center justify-center bg-white/80 backdrop-blur-sm"
    : "flex items-center justify-center py-12";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label ?? "Loading"}
      className={wrapperClass}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-12 w-12">
          <Image
            src="/logo/mark-navy-removebg-preview.png"
            alt=""
            fill
            sizes="48px"
            className="animate-loader-pulse"
            priority
          />
        </div>
        {label ? (
          <span className="text-xs text-body uppercase tracking-[0.1em]">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
