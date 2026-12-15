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

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="space-y-4 lg:col-span-6">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {featuredTools.map((tool) => {
                const isNature = tool.id === "doctor-insurance";
                const isExternal = tool.href.startsWith("http");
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
                  <div
                    key={tool.id}
                    className="flex flex-col justify-between gap-3.5 rounded-xl border border-card-edge bg-card p-4 shadow-card"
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
                              renderBidiText(tool.badge)
                            )}
                          </span>
                        )}
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-heading text-sm font-bold leading-snug text-heading sm:text-base">
                          {renderBidiText(tool.cardTitle ?? tool.name)}
                        </h3>
                        <p className="text-sm leading-relaxed text-foreground/85">
                          {renderBidiText(tool.cardSummary ?? tool.tagline)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      {tool.couponCode && (
                        <CouponCopyButton code={tool.couponCode} />
                      )}
                      {tool.opensDetailSheet ? (
                        <PartnerToolAction
                          tool={tool}
                          label={actionLabel}
                          variant="outline"
                          className="h-auto min-h-8 border-0 bg-transparent px-0 py-0 text-sm font-bold text-primary hover:bg-transparent hover:underline"
                        />
                      ) : isExternal ? (
                        <a
                          href={tool.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`group inline-flex min-h-8 items-center gap-1 text-sm font-bold hover:underline ${
                            isNature ? "text-nature" : "text-primary"
                          }`}
                        >
                          <span>{actionLabel}</span>
                          <ChevronLeft
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                            aria-hidden="true"
                          />
                          <span className="sr-only"> (נפתח בחלון חדש)</span>
                        </a>
                      ) : (
                        <Link
                          href={tool.href}
                          className="group inline-flex min-h-8 items-center gap-1 text-sm font-bold text-primary hover:underline"
                        >
                          <span>{actionLabel}</span>
                          <ChevronLeft
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                            aria-hidden="true"
                          />
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <Link
                href="/tools"
                className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover sm:min-h-10 sm:w-auto"
              >
                <span>
                  לכל השירותים, הקופונים ו-<Bdi>eSIM</Bdi>
                </span>
                <ChevronLeft
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <CurrencyCalculator
              rates={rates}
              isLive={isLive}
              updatedLabel={updatedLabel}
            />
          </div>
        </div>
      </FadeInSection>
    </SectionBand>
  );
}
