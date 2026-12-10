import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface PhotoCardProps {
  href: string;
  image: {
    src: StaticImageData | string;
    alt: string;
  };
  title: string;
  subtitle?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Borderless Airbnb/AllTrails-style photography card:
 * clean 4:3 rounded-xl image with zero overlays, borders, or drop shadow,
 * paired with bold title and muted subtitle directly underneath.
 */
export function PhotoCard({
  href,
  image,
  title,
  subtitle,
  priority = false,
  className,
}: PhotoCardProps) {
  return (
    <Link href={href} className={cn("group block text-start", className)}>
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="font-heading text-sm sm:text-base font-bold text-heading mt-2 sm:mt-3 leading-snug group-hover:text-primary transition-colors">
        {title}
      </h3>
      {subtitle && (
        <p className="text-sm text-muted-foreground mt-0.5 sm:mt-1 leading-snug">
          {subtitle}
        </p>
      )}
    </Link>
  );
}
