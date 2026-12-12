import * as React from "react";
import Link from "next/link";
import { Award, MessageCircle } from "lucide-react";
import { renderBidiText } from "@/components/ui/bdi";
import { cn } from "@/lib/utils";

type ActionBannerProps =
  | {
      variant: "vip";
      badgeLabel?: string;
      title: string;
      subtitle: React.ReactNode;
      primaryAction:
        | { label: string; onClick: () => void; href?: never }
        | { label: string; href: string; onClick?: never };
      secondaryAction?:
        | { label: string; onClick: () => void; href?: never }
        | { label: string; href: string; onClick?: never };
      layout?: "row" | "stacked";
      headingLevel?: "h2" | "h3";
      className?: string;
    }
  | {
      variant: "community";
      title: string;
      subtitle: React.ReactNode;
      ctaLabel: string;
      href: string;
      headingLevel?: "h2" | "h3";
      className?: string;
    };

/**
 * Dual-variant callout banner:
 * - "vip": Calm Deep Navy (#0e2436) with MuchiCard Gold CTA and optional secondary action.
 * - "community": Andes Green (#1b5e3f) with crisp white WhatsApp CTA.
 */
export function ActionBanner(props: ActionBannerProps) {
  const HeadingTag = props.headingLevel ?? "h2";

  if (props.variant === "community") {
    const isInternal = props.href.startsWith("/");
    const ctaClassName =
      "w-full h-11 rounded-lg bg-background text-nature text-sm sm:text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-muted active:scale-[0.98] transition-all";

    return (
      <div
        className={cn(
          "rounded-xl bg-nature p-5 sm:p-7 text-nature-foreground space-y-4 shadow-card text-start",
          props.className
        )}
      >
        <div className="space-y-1.5">
          <HeadingTag className="font-heading text-lg sm:text-[22px] font-bold text-white leading-snug">
            {props.title}
          </HeadingTag>
          <p className="text-sm sm:text-[15px] text-white/90 leading-relaxed">
            {props.subtitle}
          </p>
        </div>

        {isInternal ? (
          <Link href={props.href} className={ctaClassName}>
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{props.ctaLabel}</span>
          </Link>
        ) : (
          <a
            href={props.href}
            target="_blank"
            rel="noopener noreferrer"
            className={ctaClassName}
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{props.ctaLabel}</span>
          </a>
        )}
      </div>
    );
  }

  const isStacked = props.layout === "stacked";

  return (
    <div
      className={cn(
        "rounded-xl bg-vip-surface text-vip-foreground p-5 sm:p-7 shadow-card flex flex-col justify-between gap-4 sm:gap-6 text-start",
        props.className
      )}
    >
      <div className="space-y-2 sm:space-y-3">
        {props.badgeLabel && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-vip-gold/15 border border-vip-gold/30 text-vip-gold text-xs font-bold">
            <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{renderBidiText(props.badgeLabel)}</span>
          </span>
        )}
        <HeadingTag className="font-heading text-lg sm:text-2xl font-bold text-white leading-snug">
          {props.title}
        </HeadingTag>
        <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed">
          {props.subtitle}
        </p>
      </div>

      <div
        className={cn(
          isStacked ? "space-y-2.5" : "flex flex-wrap items-center gap-2"
        )}
      >
        {"href" in props.primaryAction && props.primaryAction.href ? (
          <Link
            href={props.primaryAction.href}
            className={cn(
              "h-11 px-4 sm:px-5 rounded-lg bg-vip-gold text-vip-gold-foreground text-sm sm:text-[15px] font-bold flex items-center justify-center hover:bg-vip-gold-hover active:scale-[0.98] transition-all whitespace-nowrap",
              isStacked ? "w-full" : "flex-1"
            )}
          >
            {props.primaryAction.label}
          </Link>
        ) : (
          <button
            type="button"
            onClick={props.primaryAction.onClick}
            className={cn(
              "h-11 px-4 sm:px-5 rounded-lg bg-vip-gold text-vip-gold-foreground text-sm sm:text-[15px] font-bold flex items-center justify-center hover:bg-vip-gold-hover active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer",
              isStacked ? "w-full" : "flex-1"
            )}
          >
            {props.primaryAction.label}
          </button>
        )}

        {props.secondaryAction &&
          ("href" in props.secondaryAction && props.secondaryAction.href ? (
            <Link
              href={props.secondaryAction.href}
              className={cn(
                "h-11 px-4 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-semibold flex items-center justify-center hover:bg-white/15 active:scale-[0.98] transition-all whitespace-nowrap",
                isStacked ? "w-full" : "shrink-0"
              )}
            >
              {props.secondaryAction.label}
            </Link>
          ) : (
            <button
              type="button"
              onClick={props.secondaryAction.onClick}
              className={cn(
                "h-11 px-4 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-semibold flex items-center justify-center hover:bg-white/15 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer",
                isStacked ? "w-full" : "shrink-0"
              )}
            >
              {props.secondaryAction.label}
            </button>
          ))}
      </div>
    </div>
  );
}
