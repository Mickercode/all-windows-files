import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { NOT_FOUND_IMAGE } from "@/lib/images";

export default function NotFound() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden">
      <Image
        src={NOT_FOUND_IMAGE.src}
        alt={NOT_FOUND_IMAGE.alt}
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />
      <div aria-hidden className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6">
        <div
          className="text-[88px] sm:text-[120px] font-medium text-white/10 leading-none"
          aria-hidden
        >
          404
        </div>
        <h1 className="text-h2 text-white mt-4">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-base text-white/50 max-w-md">
          But your operations problem does. Let&apos;s fix that.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Button variant="primary" href="/">
            Back to Home
          </Button>
          <Button variant="outline" href="/contact">
            Start a Project
          </Button>
        </div>
      </div>
    </section>
  );
}
