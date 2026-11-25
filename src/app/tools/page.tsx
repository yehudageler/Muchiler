import type { Metadata } from "next";
import Link from "next/link";
import {
  Bus,
  Compass,
  CreditCard,
  ExternalLink,
  MessageCircle,
  PlaneTakeoff,
  Radio,
  Smartphone,
  Stethoscope,
} from "lucide-react";
import { getCountries, getPartnerTools } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";

export const metadata: Metadata = {
  title: "כלים למטייל, תחבורה וקהילות וואטסאפ",
  description:
    "כל הכלים הרשמיים של מוצ׳ילר: הזמנת אוטובוסים ב-MuchiBus, אטרקציות ב-Entrada, כרטיס יציאה FlyOut, eSIM, כרטיס Max 1% וקבוצות וואטסאפ.",
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Bus,
  Compass,
  PlaneTakeoff,
  CreditCard,
  Smartphone,
  Stethoscope,
  Radio,
  MessageCircle,
};

export default async function ToolsAndCommunitiesPage() {
  const [tools, countries] = await Promise.all([
    getPartnerTools(),
    getCountries(),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:px-6 sm:py-10">
      <div className="space-y-2">
        <Badge variant="secondary">ארגז הכלים המלא של מוצ׳ילר</Badge>
        <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
          כלים למטייל, תחבורה וקהילות וואטסאפ
        </h1>
        <p className="max-w-3xl text-sm text-muted-foreground leading-relaxed">
          כל השירותים החיצוניים, ההנחות והקהילות הפעילות של מוצ׳ילר במקום אחד
          נקי ומהיר — עם שמירה מלאה על כל מזהי השותפים (Affiliates) וקודי הקופון
          הקיימים.
        </p>
      </div>

      {/* Partner Tools Grid */}
      <section aria-labelledby="all-tools-heading" className="space-y-4">
        <h2 id="all-tools-heading" className="text-lg font-extrabold text-foreground">
          שירותים רשמיים וקודי הנחה
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => {
            const Icon = ICON_MAP[tool.iconName] ?? Compass;
            const isExternal = tool.href.startsWith("http");

            return (
              <Card
                key={tool.id}
                id={tool.id}
                className="scroll-mt-28 flex flex-col justify-between p-5 space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <Badge variant="accent">{tool.badge}</Badge>
                  </div>
                  <h3 className="text-base font-extrabold text-foreground">
                    {tool.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {tool.tagline}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                  {tool.couponCode && (
                    <CouponCopyButton code={tool.couponCode} />
                  )}

                  {isExternal ? (
                    <a
                      href={tool.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ms-auto inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-extrabold text-primary-foreground hover:bg-primary-hover transition"
                    >
                      <span>פתיחת השירות</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href="/muchicard"
                      className="ms-auto inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-extrabold text-primary-foreground hover:bg-primary-hover transition"
                    >
                      <span>למועדון ההטבות</span>
                    </Link>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* WhatsApp Communities Hub */}
      <section aria-labelledby="communities-heading" className="space-y-4">
        <div className="space-y-1">
          <h2
            id="communities-heading"
            className="text-lg font-extrabold text-foreground"
          >
            קהילות הוואטסאפ הרשמיות לפי מדינות (2026–2027)
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            עדכוני אמת מהדרכים, מציאת שותפים לטרקים והתייעצות עם מטיילים שכבר
            נמצאים ביבשת
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((c) => (
            <Card
              key={c.slug}
              className="flex items-center justify-between gap-3 p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-2xl" aria-hidden="true">
                  {c.flag}
                </span>
                <div>
                  <div className="text-sm font-extrabold text-foreground">
                    קהילת מטיילים ב{c.nameHe}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    שותפים • התראות • המלצות לינה
                  </div>
                </div>
              </div>

              <a
                href={c.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-whatsapp px-3 text-xs font-extrabold text-white hover:bg-whatsapp-hover transition"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>הצטרפות</span>
              </a>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
