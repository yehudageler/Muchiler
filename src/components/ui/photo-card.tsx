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
  mobileHorizontal?: boolean;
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
  mobileHorizontal = false,
  className,
}: PhotoCardProps) {
  const isExternal = external ?? href.startsWith("http");
  const isInternalMuchiler = isMuchilerDomain(href);
  const cardClassName = cn(
    "group text-start",
    mobileHorizontal ? "flex items-start gap-3.5 sm:block" : "block",
    className
  );

  const innerContent = (
    <>
      <div
        className={cn(
          "relative aspect-[4/3] overflow-hidden rounded-xl bg-surface",
          mobileHorizontal ? "w-24 shrink-0 sm:w-full" : "w-full"
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={
            mobileHorizontal
              ? "(max-width: 640px) 96px, (max-width: 1024px) 50vw, 25vw"
              : "(max-width: 768px) 50vw, 25vw"
          }
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className={mobileHorizontal ? "min-w-0 flex-1 sm:mt-3" : undefined}>
        <h3
          className={cn(
            "font-heading text-sm sm:text-base font-bold text-heading leading-snug group-hover:text-primary transition-colors",
            mobileHorizontal ? "mt-0" : "mt-2 sm:mt-3"
          )}
        >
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
          <p
            className={cn(
              "text-sm text-muted-foreground mt-0.5 sm:mt-1 leading-snug",
              mobileHorizontal && "line-clamp-2 sm:line-clamp-none"
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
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
