import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

type ImageWithCaptionProps = Omit<ImageProps, "className"> & {
  caption?: string;
  fullBleed?: boolean;
  className?: string;
};

export function ImageWithCaption({
  caption,
  fullBleed = false,
  className,
  alt,
  ...imageProps
}: ImageWithCaptionProps) {
  return (
    <figure className={cn(fullBleed && "w-full", className)}>
      <div
        className={cn(
          "overflow-hidden",
          fullBleed ? "rounded-none" : "rounded-2xl"
        )}
      >
        <Image
          alt={alt}
          className="object-cover w-full h-full"
          {...imageProps}
        />
      </div>
      {caption ? (
        <figcaption className="text-sm text-body mt-3">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
