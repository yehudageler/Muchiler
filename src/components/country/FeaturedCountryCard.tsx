import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, MapPin } from "lucide-react";
import type { CountrySummary } from "@/types/muchiler";
import { Bdi } from "@/components/ui/bdi";
import { getCountryImage } from "@/lib/country-images";

interface FeaturedCountryCardProps {
  country: CountrySummary;
  metaLine?: React.ReactNode;
  showHighlights?: boolean;
  preloadImage?: boolean;
}

export function FeaturedCountryCard({
  country,
  metaLine,
  showHighlights = false,
  preloadImage = false,
}: FeaturedCountryCardProps) {
  const image = getCountryImage(country.slug, country.nameHe);
  const seasonLabel =
    country.shortSeason ?? country.bestSeason.split("•")[0].trim();

  return (
    <article className="group grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-8">
      <Link
        href={`/countries/${country.slug}`}
        className="relative block aspect-[16/9] overflow-hidden rounded-xl bg-surface sm:aspect-[21/10] lg:col-span-7 lg:aspect-[16/10]"
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload={preloadImage}
          placeholder="blur"
          quality={75}
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-col justify-center space-y-3 text-start lg:col-span-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-nature-soft-border bg-nature-soft px-2.5 py-0.5 text-sm font-bold text-nature-soft-foreground">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-nature"
              aria-hidden="true"
            />
            <span>מדריך מלא</span>
          </span>
          {metaLine && (
            <span className="font-medium text-muted-foreground">{metaLine}</span>
          )}
        </div>

        <div className="space-y-1.5">
          <h3 className="font-heading text-2xl font-bold leading-tight text-heading sm:text-3xl">
            <Link
              href={`/countries/${country.slug}`}
              className="transition-colors group-hover:text-primary"
            >
              {country.nameHe}
            </Link>
          </h3>

          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {country.tagline}
          </p>
        </div>

        {showHighlights ? (
          <ul className="hidden lg:grid lg:grid-cols-2 lg:gap-1.5">
            {country.highlights.slice(0, 4).map((item) => (
              <li
                key={item}
                className="flex items-center gap-1.5 text-sm font-medium text-heading"
              >
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="truncate">{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm font-medium text-muted-foreground">
            עונה מומלצת: {seasonLabel} · מטבע: <Bdi>{country.currencyCode}</Bdi>
          </p>
        )}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
          <Link
            href={`/countries/${country.slug}`}
            className="inline-flex min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover"
          >
            <span>למדריך המלא</span>
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link
            href={`/muchicard/${country.slug}`}
            className="inline-flex min-h-10 items-center text-sm font-semibold text-primary hover:underline"
          >
            <span>
              מעל <Bdi>{country.benefitsCount}</Bdi> הטבות מוצ׳יקארד
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
