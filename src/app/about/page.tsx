import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  ChevronLeft,
  Compass,
  Mail,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getPartnerTools } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import { serializeJsonLd } from "@/lib/utils";
import { Bdi } from "@/components/ui/bdi";
import { SectionBand, SectionHeading } from "@/components/ui/section-band";
import { ActionBanner } from "@/components/ui/action-banner";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "אודות מוצ׳ילר וצור קשר",
  description:
    "הסיפור של מוצ׳ילר מאז 2011, המודל של 0% עמלה מבתי העסק, דרכי יצירת קשר, דיווח על עסק בשטח וקבוצות הקהילה הרשמיות.",
  alternates: {
    canonical: "/about",
  },
};

export default async function AboutPage() {
  const tools = await getPartnerTools();
  const whatsappChannel = tools.find((t) => t.id === "whatsapp-hub");
  const whatsappHref =
    whatsappChannel?.href ??
    "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ראשי", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "אודות וצור קשר",
            item: `${SITE_URL}/about`,
          },
        ],
      },
      {
        "@type": "AboutPage",
        name: "אודות מוצ׳ילר וצור קשר",
        url: `${SITE_URL}/about`,
      },
    ],
  };

  return (
    <div dir="rtl" lang="he" className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <header className="bg-background pt-6 pb-5 sm:pt-10 sm:pb-8">
        <div className="mx-auto max-w-6xl space-y-2 px-4 sm:px-6 text-start">
          <h1 className="font-heading text-2xl font-extrabold leading-tight text-heading sm:text-4xl">
            אודות מוצ׳ילר וצור קשר
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            מאז <Bdi>2011</Bdi> מוצ׳ילר מלווה עשרות אלפי תרמילאים ישראלים ב-
            <Bdi>27</Bdi> מדינות בדרום ובמרכז אמריקה, עם מידע אמין מהשטח וקהילה
            שעוזרת בזמן אמת.
          </p>
        </div>
      </header>

      <SectionBand
        id="story"
        surface="slate"
        ariaLabelledBy="about-story-heading"
      >
        <div className="space-y-6">
          <SectionHeading
            id="about-story-heading"
            title="איך אנחנו עובדים ולמה אפשר לסמוך עלינו"
            subtitle="שקיפות מלאה מול המטיילים ומול העסקים בשטח."
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <article className="rounded-xl border border-card-edge bg-card p-5 shadow-card space-y-2 text-start">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-base font-bold text-heading">
                <Bdi>0%</Bdi> עמלה מעסקים במוצ׳יקארד
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                בתי עסק לא משלמים כדי להופיע במועדון. ההנחה שאתם מקבלים היא נטו
                בשבילכם, והעסק נבחר רק לפי ביקורות אמיתיות של מטיילים.
              </p>
            </article>

            <article className="rounded-xl border border-card-edge bg-card p-5 shadow-card space-y-2 text-start">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-nature-soft text-nature">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-base font-bold text-heading">
                אזהרות ודיס-המלצות בלי פילטרים
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                סוכנויות או ספקים שפוגעים במטיילים נכנסים לרשימת האזהרות הפומבית
                בקהילה כדי שתדעו מראש ממי להיזהר.
              </p>
            </article>

            <article className="rounded-xl border border-card-edge bg-card p-5 shadow-card space-y-2 text-start">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent-soft-foreground">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-base font-bold text-heading">
                מעל <Bdi>15</Bdi> שנות שטח ביבשת
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                מדריכי המדינות, המסלולים, הכספומטים והקופונים מתעדכנים שוטף לפי
                שינויים אמיתיים בשטח.
              </p>
            </article>
          </div>
        </div>
      </SectionBand>

      <SectionBand
        id="contact"
        surface="white"
        ariaLabelledBy="about-contact-heading"
        className="scroll-mt-24"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-5 text-start">
            <SectionHeading
              id="about-contact-heading"
              title="יצירת קשר ודיווח מהשטח"
              subtitle="נתקלתם בעסק שסירב לכבד הנחה, שינוי במחיר, או מקרה שמצריך אזהרה? כתבו לנו ונעדכן את האתר."
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-card-edge bg-surface p-4 hover:border-primary/45 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-nature text-nature-foreground">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-heading text-sm font-bold text-heading">
                      ערוץ הוואטסאפ הרשמי
                    </div>
                    <div className="text-xs text-muted-foreground">
                      עדכוני שטח והודעות בזמן אמת
                    </div>
                  </div>
                </div>
                <ChevronLeft className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span className="sr-only"> (נפתח בחלון חדש)</span>
              </a>

              <a
                href="https://www.facebook.com/groups/359722214216952/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-card-edge bg-surface p-4 hover:border-primary/45 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-heading text-sm font-bold text-heading">
                      קהילת הפייסבוק
                    </div>
                    <div className="text-xs text-muted-foreground">
                      התייעצות וחיפוש שותפים
                    </div>
                  </div>
                </div>
                <ChevronLeft className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span className="sr-only"> (נפתח בחלון חדש)</span>
              </a>

              <a
                href="mailto:muchiler@muchiler.co.il"
                className="sm:col-span-2 flex items-center justify-between gap-3 rounded-xl border border-card-edge bg-card p-4 shadow-card hover:border-primary/45 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-heading">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-heading text-sm font-bold text-heading">
                      פנייה למערכת / שיתופי פעולה / דיווח על עסק
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <Bdi>muchiler@muchiler.co.il</Bdi>
                    </div>
                  </div>
                </div>
                <ChevronLeft className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
              <Link
                href="/countries"
                className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>מדריכי המדינות</span>
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/community#warnings"
                className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>אזהרות ודיס-המלצות</span>
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
              >
                <span>שירותים וקופונים</span>
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ActionBanner
              variant="vip"
              headingLevel="h3"
              layout="stacked"
              badgeLabel="חברות שנתית · 149 ₪"
              title="מועדון ההטבות מוצ׳יקארד"
              subtitle="מעל 800 הטבות בהוסטלים, טרקים והסעות ביבשת, כולל FlyOut חינם."
              primaryAction={{ label: "לפרטים והצטרפות", href: "/muchicard" }}
              secondaryAction={{ label: "הטבות פרו", href: "/muchicard/peru" }}
            />
          </div>
        </div>
      </SectionBand>
    </div>
  );
}
