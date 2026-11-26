import type { Metadata } from "next";
import Link from "next/link";
import {
  Compass,
  Bus,
  CreditCard,
  ShieldCheck,
  PlaneTakeoff,
  Smartphone,
  ExternalLink,
  MessageCircle,
  Building2,
  PhoneCall,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  getPartnerTools,
  getCountries,
  getCurrencyRates,
} from "@/lib/data";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { CurrencyCalculator } from "@/components/home/CurrencyCalculator";

export const metadata: Metadata = {
  title: "כלים וקודי הנחה למטיילים בדרום אמריקה | מוצ׳ילר",
  description:
    "כל השירותים הרשמיים, כרטיסי אשראי, ביטוח נסיעות, כרטיסי אוטובוס MuchiBus, eSIM וקודי הנחה בלעדיים למטיילים בדרום ומרכז אמריקה.",
  alternates: {
    canonical: "/tools",
  },
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Bus,
  CreditCard,
  ShieldCheck,
  PlaneTakeoff,
  Smartphone,
  Building2,
  PhoneCall,
  Compass,
};

export default async function ToolsPage() {
  const tools = await getPartnerTools();
  const countries = await getCountries();
  const currencyRates = await getCurrencyRates();

  return (
    <div
      dir="rtl"
      lang="he"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8"
    >
      {/* Page Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant="accent">ארגז הכלים השלם</Badge>
          <Badge variant="outline">מעודכן ל-2026–2027</Badge>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
          כלים, שירותים וקודי הנחה בלעדיים למטיילים
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
          חסכו אלפי שקלים בכל טיול עם שיתופי הפעולה הרשמיים של מוצ׳ילר: MuchiBus, טיסות המשך, eSIM, ביטוח רפואי וכרטיסי אשראי ייעודיים לחו״ל.
        </p>
      </div>

      {/* Currency Calculator */}
      <section aria-label="מחשבון מט״ח">
        <CurrencyCalculator rates={currencyRates} />
      </section>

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

                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 border-t border-border pt-3">
                  {tool.couponCode && (
                    <CouponCopyButton code={tool.couponCode} />
                  )}

                  {isExternal ? (
                    <a
                      href={tool.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto ms-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-extrabold text-primary-foreground hover:bg-primary-hover transition"
                    >
                      <span>פתיחת השירות</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href="/muchicard"
                      className="w-full sm:w-auto ms-auto inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-extrabold text-primary-foreground hover:bg-primary-hover transition"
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
