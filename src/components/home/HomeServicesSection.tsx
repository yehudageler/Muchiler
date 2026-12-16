import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { CurrencyRate, PartnerTool } from "@/types/muchiler";
import { Bdi, renderBidiText } from "@/components/ui/bdi";
import { FadeInSection } from "@/components/motion/MotionPrimitives";
import { SectionBand, SectionHeading } from "@/components/ui/section-band";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { CurrencyCalculator } from "@/components/home/CurrencyCalculator";
import { PartnerBrandMark } from "@/components/tools/PartnerBrandMark";
import { PartnerToolAction } from "@/components/tools/PartnerToolAction";
import { cn } from "@/lib/utils";

interface HomeServicesSectionProps {
  partnerTools: PartnerTool[];
  rates: CurrencyRate[];
  isLive: boolean;
  updatedLabel?: string;
}

const HOME_FEATURED_IDS = [
  "travel-insurance",
  "max-card",
  "muchibus",
  "doctor-insurance",
] as const;

const STRETCHED_LINK =
  "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary";

export function HomeServicesSection({
  partnerTools,
  rates,
  isLive,
  updatedLabel,
}: HomeServicesSectionProps) {
  const toolsById = new Map(partnerTools.map((t) => [t.id, t]));
  const featuredTools = HOME_FEATURED_IDS.map((id) => toolsById.get(id)).filter(
    (t): t is PartnerTool => Boolean(t)
  );

  return (
    <SectionBand surface="slate" ariaLabelledBy="services-heading">
      <FadeInSection className="space-y-6">
        <SectionHeading
          id="services-heading"
          title="שירותים לדרך ומחשבון מט״ח"
          subtitle="שירותים וקופונים לטיול, בלי עמלות תיווך"
          action={{ label: "לכל השירותים והכלים", href: "/tools" }}
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <ul
              role="list"
              className="grid h-full grid-cols-1 gap-px overflow-hidden rounded-2xl border border-card-edge bg-card-edge shadow-card sm:grid-cols-2"
            >
              {featuredTools.map((tool, index) => {
                const isNature = tool.id === "doctor-insurance";
                const isExternal = tool.href.startsWith("http");
                const isLastOdd =
                  featuredTools.length % 2 === 1 &&
                  index === featuredTools.length - 1;
                const title = tool.cardTitle ?? tool.name;
                const displayTitle = isNature
                  ? title.replace(/\s*24\/7\s*/g, " ").trim()
                  : title;
                const displayBadge = isNature
                  ? tool.badge?.replace(/\s*24\/7\s*/g, " ").trim()
                  : tool.badge;
                const actionLabel =
                  tool.id === "travel-insurance"
                    ? "לפרטים והצעה"
                    : tool.id === "max-card"
                      ? "להזמנת הכרטיס"
                      : tool.id === "muchibus"
                        ? "להזמנה"
                        : tool.id === "doctor-insurance"
                          ? "פנייה בוואטסאפ"
                          : tool.ctaLabel ?? "לפרטים";

                return (
                  <li
                    key={tool.id}
                    className={cn(
                      "group/cell relative flex flex-col gap-3 bg-card p-4 transition-colors duration-200 sm:p-5",
                      isLastOdd && "sm:col-span-2"
                    )}
                  >
                    <div className="space-y-2.5 text-start">
                      <div className="flex items-center justify-between gap-2">
                        <PartnerBrandMark
                          toolId={tool.id}
                          iconName={tool.iconName}
                          tone={isNature ? "nature" : "primary"}
                        />
                        {tool.highlightBadge && (
                          <span
                            className={`inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${
                              isNature
                                ? "bg-nature-soft text-nature-soft-foreground"
                                : "bg-primary-soft text-primary-soft-foreground"
                            }`}
                          >
                            {tool.id === "muchibus" ? (
                              <>
                                <Bdi>10%</Bdi> הנחה
                              </>
                            ) : (
                              renderBidiText(displayBadge)
                            )}
                          </span>
                        )}
                      </div>
                      <div className="space-y-1">
                        <h3
                          className={cn(
                            "font-heading text-sm font-bold leading-snug text-heading transition-colors duration-200 sm:text-base",
                            isNature
                              ? "group-hover/cell:text-nature"
                              : "group-hover/cell:text-primary"
                          )}
                        >
                          {renderBidiText(displayTitle)}
                        </h3>
                        <p className="text-sm leading-relaxed text-foreground/85">
                          {renderBidiText(tool.cardSummary ?? tool.tagline)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
                      {tool.couponCode && (
                        <div className="relative z-10">
                          <CouponCopyButton code={tool.couponCode} />
                        </div>
                      )}
                      {tool.opensDetailSheet ? (
                        <PartnerToolAction
                          tool={tool}
                          label={actionLabel}
                          variant="outline"
                          className={`h-auto min-h-8 border-0 bg-transparent px-0 py-0 text-sm font-bold text-primary hover:bg-transparent hover:underline group-hover/cell:underline [&>svg]:transition-transform [&>svg]:duration-200 group-hover/cell:[&>svg]:-translate-x-1 motion-reduce:[&>svg]:transform-none ${STRETCHED_LINK}`}
                        />
                      ) : isExternal ? (
                        <a
                          href={tool.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "inline-flex min-h-8 items-center gap-1 text-sm font-bold hover:underline group-hover/cell:underline",
                            isNature ? "text-nature" : "text-primary",
                            STRETCHED_LINK
                          )}
                        >
                          <span>{actionLabel}</span>
                          <ChevronLeft
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/cell:-translate-x-1 motion-reduce:transform-none"
                            aria-hidden="true"
                          />
                          <span className="sr-only"> (נפתח בחלון חדש)</span>
                        </a>
                      ) : (
                        <Link
                          href={tool.href}
                          className={cn(
                            "inline-flex min-h-8 items-center gap-1 text-sm font-bold text-primary hover:underline group-hover/cell:underline",
                            STRETCHED_LINK
                          )}
                        >
                          <span>{actionLabel}</span>
                          <ChevronLeft
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/cell:-translate-x-1 motion-reduce:transform-none"
                            aria-hidden="true"
                          />
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <CurrencyCalculator
              rates={rates}
              isLive={isLive}
              updatedLabel={updatedLabel}
              className="h-full"
            />
          </div>
        </div>
      </FadeInSection>
    </SectionBand>
  );
}
