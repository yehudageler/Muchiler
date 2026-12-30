import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

function isMuchilerDomain(href: string): boolean {
  return (
    href.startsWith("/") ||
    /^https?:\/\/(www\.)?muchiler\.co\.il(\/|$)/i.test(href)
  );
}

interface PhotoCardProps {
  href: string;
  image: {
    src: StaticImageData | string;
    alt: string;
  };
  title: string;
  subtitle?: string;
  priority?: boolean;
  external?: boolean;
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
  external,
  className,
}: PhotoCardProps) {
  const isExternal = external ?? href.startsWith("http");
  const isInternalMuchiler = isMuchilerDomain(href);
  const cardClassName = cn("group block text-start", className);

  const innerContent = (
    <>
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
        <span>{title}</span>
        {isExternal && !isInternalMuchiler && (
          <ExternalLink
            className="inline-block h-3.5 w-3.5 ms-1.5 align-middle text-muted-foreground/70 group-hover:text-primary transition-colors"
            aria-hidden="true"
          />
        )}
        {isExternal && isInternalMuchiler && (
          <ChevronLeft
            className="inline-block h-4 w-4 ms-1 align-middle text-primary/75 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-primary motion-reduce:transform-none"
            aria-hidden="true"
          />
        )}
      </h3>
      {subtitle && (
        <p className="text-sm text-muted-foreground mt-0.5 sm:mt-1 leading-snug">
          {subtitle}
        </p>
      )}
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClassName}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <Link href={href} className={cardClassName}>
      {innerContent}
    </Link>
  );
}
