import * as React from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionBandProps {
  surface?: "white" | "slate" | "navy";
  bordered?: boolean;
  padding?: "default" | "compact" | "none";
  fullWidth?: boolean;
  id?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}

const SURFACE_CLASSES: Record<NonNullable<SectionBandProps["surface"]>, string> = {
  white: "bg-background text-foreground",
  slate: "bg-surface text-foreground",
  navy: "bg-vip-surface text-vip-foreground",
};

const PADDING_CLASSES: Record<NonNullable<SectionBandProps["padding"]>, string> = {
  default: "py-6 sm:py-14",
  compact: "py-5 sm:py-8",
  none: "",
};

/**
 * Alternates page sections cleanly between crisp white (#ffffff), warm-stone
 * `--surface` (#f6f5f1, "slate" variant), and VIP navy (#0e2436) with consistent
 * 1px `--border-card` (#e4e0d6) borders and generous spacing.
 */
export function SectionBand({
  surface = "white",
  bordered = true,
  padding = "default",
  fullWidth = false,
  id,
  ariaLabel,
  ariaLabelledBy,
  className,
  containerClassName,
  children,
}: SectionBandProps) {
  const borderClass = bordered
    ? surface === "navy"
      ? "border-t border-white/10"
      : "border-t border-card-edge"
    : "";

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        SURFACE_CLASSES[surface],
        borderClass,
        PADDING_CLASSES[padding],
        className
      )}
    >
      {fullWidth ? (
        children
      ) : (
        <div className={cn("mx-auto max-w-6xl px-4 sm:px-6", containerClassName)}>
          {children}
        </div>
      )}
    </section>
  );
}

interface SectionHeadingProps {
  title: string;
  as?: "h2" | "h3";
  id?: string;
  subtitle?: string;
  action?: {
    label: string;
    href: string;
  };
  endSlot?: React.ReactNode;
  className?: string;
}

/**
 * Consistent RTL section header with optional subtitle, side link, or inline control slot.
 */
export function SectionHeading({
  title,
  as = "h2",
  id,
  subtitle,
  action,
  endSlot,
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;

  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6",
        className
      )}
    >
      <div className="space-y-1 text-start min-w-0">
        <HeadingTag
          id={id}
          className={cn(
            "font-heading font-bold text-heading leading-snug",
            as === "h2" ? "text-lg sm:text-[28px]" : "text-base sm:text-xl"
          )}
        >
          {title}
        </HeadingTag>
        {subtitle && (
          <p className="text-sm text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {endSlot ? (
        <div className="shrink-0">{endSlot}</div>
      ) : action ? (
        <Link
          href={action.href}
          className="group inline-flex w-fit items-center gap-1 text-sm font-bold text-primary hover:underline whitespace-nowrap shrink-0"
        >
          <span>{action.label}</span>
          <ChevronLeft
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
            aria-hidden="true"
          />
        </Link>
      ) : null}
    </div>
  );
}
