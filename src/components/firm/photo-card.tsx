import type { Photo } from "@/lib/content/photos";
import { cn } from "@/lib/cn";
import { useCopy } from "@/lib/i18n";

/** A real photograph as an editorial card, never rendered wider than its exported width. */
export function PhotoCard({
  photo,
  sizes,
  eager = false,
  className,
}: {
  photo: Photo;
  sizes?: string;
  eager?: boolean;
  className?: string;
}) {
  const caption = useCopy(photo.caption);
  const file = (w: number, ext: string) => `${photo.src}${w === photo.width ? "" : `-${w}`}.${ext}`;
  const srcSet = (ext: string) => photo.widths.map((w) => `${file(w, ext)} ${w}w`).join(", ");
  const imgSizes =
    sizes ?? `(min-width: ${photo.width + 48}px) ${photo.width}px, calc(100vw - 48px)`;
  return (
    <figure className={cn("w-full", className)} style={{ maxWidth: photo.width }}>
      <picture>
        <source type="image/webp" srcSet={srcSet("webp")} sizes={imgSizes} />
        <img
          src={file(photo.width, "jpg")}
          srcSet={srcSet("jpg")}
          sizes={imgSizes}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          decoding="async"
          className="block h-auto w-full rounded-xl border border-white/10"
        />
      </picture>
      <figcaption className="mt-3 text-xs leading-relaxed text-slate-400">{caption}</figcaption>
    </figure>
  );
}
