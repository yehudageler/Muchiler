import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, MessageCircle } from "lucide-react";
import { getPartnerTools } from "@/lib/data";
import { getLiveCurrencyRates } from "@/lib/rates";
import { renderBidiText } from "@/components/ui/bdi";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { CurrencyCalculator } from "@/components/home/CurrencyCalculator";
import { PartnerBrandMark } from "@/components/tools/PartnerBrandMark";
import { PartnerToolAction } from "@/components/tools/PartnerToolAction";
import { SectionBand, SectionHeading } from "@/components/ui/section-band";
import { StickySectionTabs } from "@/components/ui/sticky-section-tabs";
import type { PartnerTool } from "@/types/muchiler";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "שירותים לדרך, קופונים ומחשבון מט״ח",
  description:
    "שירותי חובה וקודי הנחה למטיילים בדרום ומרכז אמריקה: לפני הטיסה (ביטוח, כרטיס Max 1%, FlyOut, eSIM, לוויין Magnus) ובשטח (MuchiBus, Booking, Entrada, רופא 24/7 ומחשבון מט״ח חי).",
  alternates: {
    canonical: "/tools",
  },
};

function FlagshipToolCard({
  tool,
  tone = "primary",
}: {
  tool: PartnerTool;
  tone?: "primary" | "nature";
}) {
  const isExternal = tool.href.startsWith("http");
  const ctaLabel = tool.ctaLabel ?? "לפרטים נוספים";
  const isNature = tone === "nature";
  const showBadge = Boolean(tool.highlightBadge);

  return (
    <article
      id={tool.id}
      className="scroll-mt-24 flex flex-col justify-between gap-4 rounded-xl border border-card-edge bg-card p-4 sm:p-5 shadow-card"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <PartnerBrandMark
            toolId={tool.id}
            iconName={tool.iconName}
            tone={tone}
          />

          {showBadge && (
            <span
              className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold ${
                isNature
                  ? "border border-nature-soft-border bg-nature-soft text-nature-soft-foreground"
                  : "border border-accent-soft-border bg-accent-soft text-accent-soft-foreground"
              }`}
            >
              {renderBidiText(tool.badge)}
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <h3 className="font-heading text-base font-bold leading-snug text-heading sm:text-lg">
            {renderBidiText(tool.cardTitle ?? tool.name)}
          </h3>
          <p className="text-sm leading-relaxed text-foreground/85">
            {renderBidiText(tool.cardSummary ?? tool.tagline)}
          </p>
          {tool.cardNote && (
            <p className="text-xs leading-relaxed text-muted-foreground">
              {renderBidiText(tool.cardNote)}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 border-t border-border/70 pt-3.5">
        {tool.opensDetailSheet ? (
          <PartnerToolAction tool={tool} label={ctaLabel} variant="primary" />
        ) : isExternal ? (
          <a
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex w-full sm:w-auto min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg px-4 text-sm font-bold transition ${
              isNature
                ? "bg-nature text-nature-foreground hover:bg-nature-hover"
                : "bg-primary text-primary-foreground hover:bg-primary-hover"
            }`}
          >
            {isNature ? (
              <>
                <MessageCircle
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{ctaLabel}</span>
              </>
            ) : (
              <>
                <span>{ctaLabel}</span>
                <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              </>
            )}
            <span className="sr-only"> (נפתח בחלון חדש)</span>
          </a>
        ) : (
          <Link
            href={tool.href}
            className="inline-flex w-full sm:w-auto min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover"
          >
            <span>{ctaLabel}</span>
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        )}

        {tool.couponCode && <CouponCopyButton code={tool.couponCode} />}
      </div>
    </article>
  );
}

function AiryToolRow({ tool }: { tool: PartnerTool }) {
  const isExternal = tool.href.startsWith("http");
  const ctaLabel = tool.ctaLabel ?? "לפרטים נוספים";
  const showRowBadge = !tool.couponCode;

  return (
    <div
      id={tool.id}
      className="scroll-mt-24 flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-5"
    >
      <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-start sm:gap-5">
        <div className="sm:w-28 sm:shrink-0 sm:pt-0.5">
          <PartnerBrandMark toolId={tool.id} iconName={tool.iconName} />
        </div>
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-sm font-bold text-heading sm:text-base">
              {renderBidiText(tool.name)}
            </h3>
            {showRowBadge &&
              (tool.highlightBadge ? (
                <span className="rounded-md border border-accent-soft-border bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-soft-foreground">
                  {renderBidiText(tool.badge)}
                </span>
              ) : (
                <span className="text-sm text-muted-foreground">
                  {renderBidiText(tool.badge)}
                </span>
              ))}
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {renderBidiText(tool.cardSummary ?? tool.tagline)}
          </p>
        </div>
      </div>

      <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto sm:shrink-0">
        {tool.couponCode && <CouponCopyButton code={tool.couponCode} />}
        {tool.opensDetailSheet ? (
          <PartnerToolAction
            tool={tool}
            label={ctaLabel}
            variant="outline"
            className="flex-1 sm:flex-initial"
          />
        ) : isExternal ? (
          <a
            href={tool.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 sm:flex-initial min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg border border-card-edge bg-card px-3.5 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <span>{ctaLabel}</span>
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only"> (נפתח בחלון חדש)</span>
          </a>
        ) : (
          <Link
            href={tool.href}
            className="inline-flex flex-1 sm:flex-initial min-h-11 sm:min-h-10 items-center justify-center gap-1.5 rounded-lg border border-card-edge bg-card px-3.5 text-sm font-bold text-primary transition hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <span>{ctaLabel}</span>
            <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

export default async function ToolsPage() {
  const [tools, liveRates] = await Promise.all([
    getPartnerTools(),
    getLiveCurrencyRates(),
  ]);

  const toolById = new Map(tools.map((t) => [t.id, t]));

  const beforeFlightFlagship = [
    toolById.get("travel-insurance"),
    toolById.get("max-card"),
  ].filter((t): t is PartnerTool => Boolean(t));

  const beforeFlightRows = [
    toolById.get("flyout"),
    toolById.get("esim"),
    toolById.get("magnus"),
  ].filter((t): t is PartnerTool => Boolean(t));

  const doctorTool = toolById.get("doctor-insurance");
  const muchibusTool = toolById.get("muchibus");

  const onTheRoadRows = [
    toolById.get("booking"),
    toolById.get("entrada"),
  ].filter((t): t is PartnerTool => Boolean(t));

  return (
    <div dir="rtl" lang="he" className="bg-background">
      {/* Compact Page Header Band */}
      <header className="bg-background pt-4 pb-3 sm:pt-8 sm:pb-5">
        <div className="mx-auto max-w-6xl space-y-1 px-4 sm:px-6">
          <h1 className="font-heading text-2xl font-extrabold leading-tight text-heading sm:text-4xl">
            שירותים לדרך
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            ביטוח, כרטיסים, אוטובוסים, קופונים ומחשבון מט״ח חי.
          </p>
        </div>
      </header>

      {/* Mobile-Only Sticky ScrollSpy Underline Tab Bar */}
      <StickySectionTabs
        className="lg:hidden"
        ariaLabel="ניווט מהיר בארגז הכלים"
        tabs={[
          { id: "before-flight", label: "לפני הטיסה" },
          { id: "on-the-road", label: "כבר בשטח" },
          { id: "currency-calculator", label: "מחשבון מט״ח" },
        ]}
      />

      {/* Desktop 2-Column Workspace (Tools Rail + Sticky Currency Calculator) / Mobile Vertical Stack */}
      <SectionBand
        surface="slate"
        bordered={false}
        ariaLabel="ארגז כלים ושירותים לדרך"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Main Partner Sections */}
          <div className="space-y-10 lg:col-span-7">
            {/* Group 1: Before Flight */}
            <section
              id="before-flight"
              aria-labelledby="before-flight-heading"
              className="scroll-mt-24 space-y-5"
            >
              <SectionHeading
                id="before-flight-heading"
                title="לפני הטיסה"
                subtitle="ביטוח נסיעות, כרטיס אשראי 1% עמלה, כרטיס יציאה לצ׳ק-אין, eSIM ותקשורת לוויינית."
              />

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {beforeFlightFlagship.map((tool) => (
                  <FlagshipToolCard key={tool.id} tool={tool} />
                ))}
              </div>

              <div className="divide-y divide-border rounded-xl border border-card-edge bg-card px-4 shadow-card sm:px-5">
                {beforeFlightRows.map((tool) => (
                  <AiryToolRow key={tool.id} tool={tool} />
                ))}
              </div>
            </section>

            {/* Group 2: On The Road */}
            <section
              id="on-the-road"
              aria-labelledby="on-the-road-heading"
              className="scroll-mt-24 space-y-5 pt-2 border-t border-card-edge"
            >
              <div className="space-y-5">
                <SectionHeading
                  id="on-the-road-heading"
                  title="כבר בשטח"
                  subtitle="אוטובוסים, רופא עד ההוסטל 24/7, לינה ואטרקציות בעברית."
                />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {muchibusTool && (
                    <FlagshipToolCard tool={muchibusTool} tone="primary" />
                  )}
                  {doctorTool && (
                    <FlagshipToolCard tool={doctorTool} tone="nature" />
                  )}
                </div>

                <div className="divide-y divide-border rounded-xl border border-card-edge bg-card px-4 shadow-card sm:px-5">
                  {onTheRoadRows.map((tool) => (
                    <AiryToolRow key={tool.id} tool={tool} />
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Sticky Sidebar on Desktop / Bottom Band on Mobile: Live Currency Calculator */}
          <aside
            id="currency-calculator"
            aria-label="מחשבון מט״ח"
            className="scroll-mt-24 lg:col-span-5 lg:sticky lg:top-20"
          >
            <CurrencyCalculator
              rates={liveRates.rates}
              isLive={liveRates.isLive}
              updatedLabel={liveRates.updatedLabel}
            />
          </aside>
        </div>
      </SectionBand>
    </div>
  );
}
