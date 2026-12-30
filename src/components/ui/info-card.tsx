import * as React from "react";
import Image from "next/image";
import {
  AlertTriangle,
  BedDouble,
  Bus,
  ChevronLeft,
  MapPin,
  Mountain,
  ShieldAlert,
  Sparkles,
  Tag,
  Utensils,
} from "lucide-react";
import type { BenefitCategory, MuchicardBenefit } from "@/types/muchiler";
import { renderBidiText } from "@/components/ui/bdi";
import { cn } from "@/lib/utils";

interface InfoCardProps {
  tier?: "neutral" | "caution" | "danger";
  eyebrow: string;
  location?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * 3-tier severity ladder card for country guides and community safety notices.
 * Uniform 1px border, clean top strip, zero thick side stripes.
 */
export function InfoCard({
  tier = "neutral",
  eyebrow,
  location,
  title,
  children,
  className,
}: InfoCardProps) {
  const frameClass =
    tier === "danger"
      ? "border-danger-soft-border"
      : tier === "caution"
        ? "border-accent-soft-border"
        : "border-card-edge";

  const stripClass =
    tier === "danger"
      ? "bg-danger-soft border-b border-danger-soft-border text-danger-foreground"
      : tier === "caution"
        ? "bg-accent-soft border-b border-accent-soft-border text-accent-soft-foreground"
        : "bg-muted border-b border-card-edge text-muted-foreground";

  return (
    <article
      className={cn(
        "bg-card rounded-xl border overflow-hidden shadow-card text-start flex flex-col",
        frameClass,
        className
      )}
    >
      <div
        className={cn(
          "px-3.5 py-2 sm:px-4 sm:py-2.5 flex flex-wrap items-center gap-1.5 text-xs",
          stripClass
        )}
      >
        {tier === "danger" ? (
          <ShieldAlert className="h-4 w-4 text-danger shrink-0" aria-hidden="true" />
        ) : tier === "caution" ? (
          <AlertTriangle
            className="h-4 w-4 text-accent-soft-foreground shrink-0"
            aria-hidden="true"
          />
        ) : (
          <MapPin className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
        )}
        <span className={cn(tier !== "neutral" ? "font-bold" : "font-semibold")}>
          {eyebrow}
        </span>
        {location && (
          <>
            <span aria-hidden="true">·</span>
            <span className="font-semibold">{location}</span>
          </>
        )}
      </div>

      <div className="p-3.5 sm:p-5 space-y-1.5 flex-1">
        <h3 className="font-heading text-[15px] sm:text-base font-bold text-heading leading-snug">
          {title}
        </h3>
        <div className="text-sm text-foreground leading-relaxed">{children}</div>
      </div>
    </article>
  );
}

const SHORT_CATEGORY_LABELS: Record<BenefitCategory, string> = {
  hostels: "לינה",
  attractions: "טרקים ואטרקציות",
  transport: "תחבורה",
  restaurants: "מסעדות",
  carnival: "קרנבל",
};

const CATEGORY_ICONS: Record<BenefitCategory, React.ComponentType<{ className?: string }>> = {
  hostels: BedDouble,
  attractions: Mountain,
  transport: Bus,
  restaurants: Utensils,
  carnival: Sparkles,
};

interface BusinessBenefitCardProps {
  benefit: MuchicardBenefit;
  onSelect: (benefit: MuchicardBenefit) => void;
  showCity?: boolean;
  className?: string;
}

/**
 * Clickable MuchiCard business card:
 * - Top row: 84×84 image (or clean category icon tile) | meta + Hebrew cue + name | 36×36 blue entry arrow
 * - Bottom row: full-width warm-gold discount bar
 * Clicking anywhere opens BusinessDetailSheet (zero extra WhatsApp/details buttons in the list).
 */
export function BusinessBenefitCard({
  benefit,
  onSelect,
  showCity = false,
  className,
}: BusinessBenefitCardProps) {
  const CategoryIcon = CATEGORY_ICONS[benefit.category];
  const shortCategory = SHORT_CATEGORY_LABELS[benefit.category] ?? benefit.categoryLabel;
  const hasHebrew =
    benefit.whatsappLang === "he" || benefit.secondaryWhatsappLang === "he";
  const discountText = benefit.discountBadge.includes("הנחה")
    ? benefit.discountBadge
    : `הנחה: ${benefit.discountBadge}`;

  return (
    <button
      type="button"
      onClick={() => onSelect(benefit)}
      className={cn(
        "group w-full text-start bg-card rounded-xl border border-card-edge p-3 shadow-card flex flex-col justify-between gap-2.5 cursor-pointer hover:border-primary/60 hover:shadow-card-hover active:scale-[0.99] transition-[border-color,box-shadow,transform] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        className
      )}
    >
      <div className="flex w-full items-center gap-3">
        {benefit.imageUrl ? (
          <Image
            src={benefit.imageUrl}
            alt={benefit.nameHe}
            width={84}
            height={84}
            sizes="84px"
            quality={75}
            className={cn(
              "h-[84px] w-[84px] rounded-lg shrink-0",
              benefit.isLogoImage
                ? "object-contain bg-white border border-card-edge/70 p-1.5"
                : "object-cover bg-surface-chip"
            )}
          />
        ) : (
          <div
            aria-hidden="true"
            className="h-[84px] w-[84px] rounded-lg bg-primary-soft border border-primary-soft-border/60 text-primary flex items-center justify-center shrink-0"
          >
            <CategoryIcon className="h-7 w-7" />
          </div>
        )}

        <div className="flex-1 min-w-0 space-y-1 text-start">
          <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            <span>{shortCategory}</span>
            {showCity && (
              <>
                <span aria-hidden="true">·</span>
                <span>{benefit.city}</span>
              </>
            )}
            {hasHebrew && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-nature font-semibold">✓ עברית</span>
              </>
            )}
          </div>
          <h3 className="font-heading text-[15px] font-bold leading-snug text-heading line-clamp-2 transition-colors group-hover:text-primary">
            {benefit.nameHe}
          </h3>
        </div>

        <span
          aria-hidden="true"
          className="w-9 h-9 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0 transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
        >
          <ChevronLeft
            className="h-5 w-5 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
          />
        </span>
      </div>

      <div className="w-full bg-accent-soft border border-accent-soft-border text-accent-soft-foreground text-sm sm:text-[15px] font-extrabold px-3 py-2 rounded-lg flex items-center gap-2 text-start leading-snug">
        <Tag
          className="h-4 w-4 text-accent-soft-foreground shrink-0"
          aria-hidden="true"
        />
        <span>{renderBidiText(discountText)}</span>
      </div>
    </button>
  );
}
