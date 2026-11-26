"use client";

import * as React from "react";
import {
  CheckCircle2,
  Database,
  ExternalLink,
  FileEdit,
  Globe,
  PlusCircle,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wrench,
} from "lucide-react";
import type { MuchicardApplication } from "@/types/muchiler";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AdminDashboardClientProps {
  initialApplications: MuchicardApplication[];
}

type AdminTabId =
  | "muchicard-queue"
  | "benefits-cms"
  | "guides-cms"
  | "seo-migration";

const SEO_VERIFICATION_LINKS = [
  {
    from: "/peru/perumain.html",
    to: "/countries/peru",
    note: "הפניית 301 קבועה למדריך פרו",
  },
  {
    from: "/bolivia/boliviamain.html",
    to: "/countries/bolivia",
    note: "הפניית 301 קבועה למדריך בוליביה",
  },
  {
    from: "/muchicard-sa/brazil.html",
    to: "/muchicard?country=brazil",
    note: "הפניית 301 לאינדקס הטבות ברזיל",
  },
  {
    from: "/extend.html",
    to: "/muchicard?renew=1",
    note: "הפניית 301 לחידוש כרטיס קיים",
  },
  {
    from: "/sitemap.xml",
    to: "Sitemap XML",
    note: "מפת אתר דינמית לגוגל",
  },
  {
    from: "/robots.txt",
    to: "Robots Policy",
    note: "מדיניות סריקה (כולל חסימת /admin)",
  },
];

export function AdminDashboardClient({
  initialApplications,
}: AdminDashboardClientProps) {
  const [activeTab, setActiveTab] =
    React.useState<AdminTabId>("muchicard-queue");

  const [applications, setApplications] =
    React.useState<MuchicardApplication[]>(initialApplications);

  const [demoBenefitsAdded, setDemoBenefitsAdded] = React.useState<
    { name: string; city: string; discount: string; lang: string }[]
  >([]);

  const [newBizName, setNewBizName] = React.useState("");
  const [newBizCity, setNewBizCity] = React.useState("קוסקו");
  const [newBizDiscount, setNewBizDiscount] = React.useState("15% הנחה ללילה");
  const [newBizLang, setNewBizLang] = React.useState("מענה בעברית 🇮🇱");

  const [guideSavedToast, setGuideSavedToast] = React.useState(false);

  const [dirtyWaInput, setDirtyWaInput] = React.useState(
    "https://wa.me/57%20320%205479874%E2%81%A9"
  );

  const cleanedWaPreview = React.useMemo(() => {
    const stripped = dirtyWaInput
      .replace(/^https?:\/\/wa\.me\//i, "")
      .replace(/%[0-9a-fA-F]{2}/g, "");
    const digits = stripped.replace(/\D/g, "");
    return {
      digits,
      url: digits
        ? buildWhatsAppUrl(
            digits,
            "Jardin del Eden Guatape",
            "15,000 פסו הנחה ללילה",
            "15,000 COP discount per night",
            "es"
          )
        : "",
    };
  }, [dirtyWaInput]);

  const approveAndSendCard = (id: string) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, status: "approved" } : app
      )
    );
  };

  const handleAddDemoBenefit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBizName.trim()) return;
    setDemoBenefitsAdded((prev) => [
      {
        name: newBizName.trim(),
        city: newBizCity,
        discount: newBizDiscount,
        lang: newBizLang,
      },
      ...prev,
    ]);
    setNewBizName("");
  };

  const pendingCount = applications.filter(
    (a) => a.status === "pending_review"
  ).length;

  const tabs: {
    id: AdminTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: "muchicard-queue",
      label: `תור אישור מוצ׳יקארד (${pendingCount} ממתינים)`,
      icon: UserCheck,
    },
    {
      id: "benefits-cms",
      label: "ניהול 800+ הטבות ודיס-המלצות",
      icon: PlusCircle,
    },
    {
      id: "guides-cms",
      label: "עורך מדריכי מדינות ובאנרים",
      icon: FileEdit,
    },
    {
      id: "seo-migration",
      label: "מגן SEO והסבת Joomla",
      icon: Globe,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Admin Header Banner */}
      <div className="rounded-3xl border border-border bg-card p-5 sm:p-7 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>הדגמה לבעלי מוצ׳ילר ולצוות העורכים</span>
            </Badge>
            <Badge variant="secondary">
              <Database className="h-3 w-3" aria-hidden="true" />
              <span>תשתית: Supabase + RLS + Grow Webhook</span>
            </Badge>
          </div>
          <span className="text-xs font-bold text-muted-foreground">
            ממשק ניהול מותאם אישית בעברית (מחליף את Joomla 1.5 הישנה)
          </span>
        </div>

        <h1 className="flex flex-wrap items-center gap-2 text-2xl font-extrabold text-foreground sm:text-3xl">
          <span>מרכז השליטה של צוות מוצ׳ילר</span>
          <code
            dir="ltr"
            className="rounded-xl border border-border bg-muted px-2.5 py-0.5 font-mono text-base font-bold text-primary sm:text-lg"
          >
            /admin
          </code>
        </h1>
        <p className="max-w-3xl text-xs sm:text-sm text-muted-foreground leading-relaxed">
          כך ייראו החיים של צוות מוצ׳ילר ביום שאחרי השדרוג: בלי קוד, בלי להצליב
          ידנית מיילים מ-Grow ובלי לעצב כרטיסי JPG ידנית. כל שינוי כאן מתעדכן
          מיידית באתר המטיילים תוך שמירה אוטומטית על כתובות ה-SEO בגוגל.
        </p>

        {/* Accessible Tabs (2x2 clean grid on 390px, horizontal flex on sm+) */}
        <div
          role="tablist"
          aria-label="אזורי הניהול בלוח הבקרה"
          className="grid grid-cols-2 gap-2 pt-2 sm:flex sm:flex-wrap"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center justify-center sm:justify-start gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-start">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: 1-Click MuchiCard Selfie Approval & Auto-Card Issuance */}
      {activeTab === "muchicard-queue" && (
        <div
          role="tabpanel"
          id="panel-muchicard-queue"
          aria-labelledby="tab-muchicard-queue"
          className="space-y-4"
        >
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-xs sm:text-sm text-emerald-950">
            <ShieldCheck
              className="inline h-4 w-4 text-emerald-700 me-1.5"
              aria-hidden="true"
            />
            <strong>אוטומציה מלאה מול Grow (משולם):</strong> ברגע שמטייל משלם
            149 ₪, מתקבלת הודעת <code dir="ltr">Webhook</code> אוטומטית שמצמידה
            את אישור התשלום לתמונת הסלפי שלו (השמורה בתיקייה פרטית מוגנת). לחיצה
            אחת על <strong>&quot;אשר ושלח כרטיס&quot;</strong> מייצרת ושולחת לו
            את כרטיס ה-VIP לוואטסאפ ולמייל בשנייה!
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {applications.map((app) => (
              <Card
                key={app.id}
                className="flex flex-col justify-between p-4 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-muted-foreground">
                      {app.id}
                    </span>
                    <Badge
                      variant={
                        app.status === "approved" ? "hebrew" : "accent"
                      }
                    >
                      {app.status === "approved"
                        ? "הונפק ונשלח אוטומטית ✓"
                        : "ממתין לאישור סלפי"}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-sm font-black text-primary">
                      {app.avatarInitials}
                    </div>
                    <div className="min-w-0">
                      <div
                        dir="ltr"
                        className="truncate text-sm font-extrabold text-foreground text-end"
                      >
                        {app.fullNameEn}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        <bdi dir="ltr">{app.phone}</bdi> • {app.submittedAt}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-muted/60 p-2.5 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">סטטוס Grow:</span>
                      <span className="font-extrabold text-emerald-700">
                        שולם 149 ₪ (<bdi dir="ltr">{app.growTransactionId}</bdi>)
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">ליד לביטוח:</span>
                      <span className="font-bold text-foreground">
                        {app.wantsInsuranceQuote
                          ? "מעוניין בהצעה לביטוח ✓"
                          : "ללא בקשה"}
                      </span>
                    </div>
                  </div>
                </div>

                {app.status === "pending_review" ? (
                  <Button
                    type="button"
                    variant="whatsapp"
                    onClick={() => approveAndSendCard(app.id)}
                    className="w-full font-extrabold"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>אשר סלפי ושלח כרטיס אוטומטית</span>
                  </Button>
                ) : (
                  <div className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-emerald-50 text-xs font-extrabold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>הכרטיס נשלח למייל ולוואטסאפ!</span>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Structured Benefits & Warnings CMS */}
      {activeTab === "benefits-cms" && (
        <div
          role="tabpanel"
          id="panel-benefits-cms"
          aria-labelledby="tab-benefits-cms"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <Card className="lg:col-span-5 p-5 space-y-4">
            <h2 className="text-base font-extrabold text-foreground">
              הוספת עסק חדש לאינדקס מוצ׳יקארד (ניסוי חי)
            </h2>
            <form onSubmit={handleAddDemoBenefit} className="space-y-3">
              <div className="space-y-1">
                <label
                  htmlFor="admin-biz-name"
                  className="block text-xs font-bold text-muted-foreground"
                >
                  שם ההוסטל / האטרקציה בעברית
                </label>
                <input
                  id="admin-biz-name"
                  type="text"
                  required
                  value={newBizName}
                  onChange={(e) => setNewBizName(e.target.value)}
                  placeholder="למשל: הוסטל קאסה ישראל"
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label
                    htmlFor="admin-biz-city"
                    className="block text-xs font-bold text-muted-foreground"
                  >
                    עיר ויעד
                  </label>
                  <select
                    id="admin-biz-city"
                    value={newBizCity}
                    onChange={(e) => setNewBizCity(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border bg-background px-2.5 text-sm"
                  >
                    <option value="קוסקו">קוסקו (פרו)</option>
                    <option value="לימה">לימה (פרו)</option>
                    <option value="ריו דה ז׳נרו">ריו דה ז׳נרו (ברזיל)</option>
                    <option value="בואנוס איירס">
                      בואנוס איירס (ארגנטינה)
                    </option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="admin-biz-lang"
                    className="block text-xs font-bold text-muted-foreground"
                  >
                    שפת מענה בוואטסאפ
                  </label>
                  <select
                    id="admin-biz-lang"
                    value={newBizLang}
                    onChange={(e) => setNewBizLang(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border bg-background px-2.5 text-sm"
                  >
                    <option value="מענה בעברית 🇮🇱">מענה בעברית 🇮🇱</option>
                    <option value="אנגלית">אנגלית</option>
                    <option value="ספרדית">ספרדית</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="admin-biz-discount"
                  className="block text-xs font-bold text-muted-foreground"
                >
                  תגית גובה ההטבה
                </label>
                <input
                  id="admin-biz-discount"
                  type="text"
                  value={newBizDiscount}
                  onChange={(e) => setNewBizDiscount(e.target.value)}
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                />
              </div>

              <Button
                type="submit"
                variant="default"
                className="w-full font-extrabold"
              >
                שמור ופרסם מיד באינדקס מוצ׳יקארד
              </Button>
            </form>
          </Card>

          <Card className="lg:col-span-7 p-5 space-y-3">
            <h2 className="text-base font-extrabold text-foreground">
              תצוגת הטבלה המובנית ב-Supabase (מחליפה את דפי הטקסט בג׳ומלה)
            </h2>
            <p className="text-xs text-muted-foreground">
              כל 800+ העסקים מיובאים אוטומטית מהאתר הקיים לטבלה נקייה שניתנת
              לחיפוש, עריכה או כיבוי בלחיצת כפתור:
            </p>

            <div className="space-y-2 pt-1">
              {demoBenefitsAdded.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-extrabold text-emerald-950">
                      חדש! {item.name}
                    </span>{" "}
                    <span className="text-emerald-800">
                      • {item.city} • {item.lang}
                    </span>
                  </div>
                  <Badge variant="accent">{item.discount}</Badge>
                </div>
              ))}

              {[
                {
                  name: "תכל׳ס פרו — סוכנות טיולים וטרקים",
                  city: "קוסקו (פרו)",
                  discount: "30 סול לטרקים",
                  lang: "מענה בעברית 🇮🇱",
                },
                {
                  name: "הוסטל טריפ מאנקי Zona G",
                  city: "בוגוטה (קולומביה)",
                  discount: "15% הנחה",
                  lang: "אנגלית",
                },
                {
                  name: "איידיאל סושיאל הוסטל",
                  city: "בואנוס איירס (ארגנטינה)",
                  discount: "10% הנחה",
                  lang: "מענה בעברית 🇮🇱",
                },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-bold text-foreground">
                      {row.name}
                    </span>{" "}
                    <span className="text-muted-foreground">
                      • {row.city} • {row.lang}
                    </span>
                  </div>
                  <Badge variant="outline">{row.discount}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* TAB 3: Country Guides & SEO Editor Preview */}
      {activeTab === "guides-cms" && (
        <div
          role="tabpanel"
          id="panel-guides-cms"
          aria-labelledby="tab-guides-cms"
        >
          <Card className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold text-foreground">
                  עורך מדריך מדינה בעברית (כמו מסמך וורד נקי — ללא HTML מסובך)
                </h2>
                <p className="text-xs text-muted-foreground">
                  שמירת שינוי מרעננת את העמוד הסטטי בשרתי ה-CDN תוך שבריר שנייה
                  (ISR) ושומרת אוטומטית על ההפניה מ-
                  <code dir="ltr">/peru/perumain.html</code>
                </p>
              </div>
              <Badge variant="hebrew">SEO מוגן 100% (301 פעיל)</Badge>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label
                  htmlFor="admin-seo-title"
                  className="block text-xs font-bold text-muted-foreground"
                >
                  כותרת SEO לגוגל (Title)
                </label>
                <input
                  id="admin-seo-title"
                  type="text"
                  defaultValue="פרו — מפה, מסלולים, מזג אוויר, פירוט ערים ואטרקציות | מוצ׳ילר"
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs font-semibold"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="admin-affiliate-url"
                  className="block text-xs font-bold text-muted-foreground"
                >
                  קישור שותף משויך לפרק התחבורה (MuchiBus Affiliate)
                </label>
                <input
                  id="admin-affiliate-url"
                  type="text"
                  dir="ltr"
                  defaultValue="https://muchibus.bookaway.com/?offer_id=34&aff_id=2490"
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="admin-guide-body"
                className="block text-xs font-bold text-muted-foreground"
              >
                תוכן פרק: כללי בטיחות ורופא עד ההוסטל (עורך עשיר RTL)
              </label>
              <textarea
                id="admin-guide-body"
                rows={4}
                defaultValue="חוק ברזל למטיילים בפרו: לעולם לא יוצאים לטרק עצמאי לבד בהווארז או בקוסקו! יוצאים בקבוצה של לפחות 3 מטיילים ומצטיידים במכשיר לווייני Magnus. להזמנת רופא מוכר בביטוח ישירות לחדר בהוסטל לחצו על כפתור הוואטסאפ."
                className="w-full rounded-xl border border-border bg-background p-3 text-xs sm:text-sm leading-relaxed"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button
                type="button"
                onClick={() => {
                  setGuideSavedToast(true);
                  setTimeout(() => setGuideSavedToast(false), 2500);
                }}
                className="font-extrabold"
              >
                שמור ועדכן עמוד חי ב-CDN
              </Button>

              {guideSavedToast && (
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>נשמר! העמוד התעדכן מיד ללא פגיעה בדירוג בגוגל.</span>
                </span>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* TAB 4: SEO Shield & Joomla 1.5 Migration Diagnostics */}
      {activeTab === "seo-migration" && (
        <div
          role="tabpanel"
          id="panel-seo-migration"
          aria-labelledby="tab-seo-migration"
          className="space-y-4"
        >
          {/* Live Server Diagnostic Comparison Card */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card className="border-rose-300 bg-rose-50/70 p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-rose-950 font-extrabold text-sm">
                  <ShieldAlert
                    className="h-4 w-4 shrink-0 text-rose-700"
                    aria-hidden="true"
                  />
                  <span>השרת הישן: Joomla 1.5 + PHP 5.3.29</span>
                </div>
                <Badge variant="danger">דורש החלפה דחופה</Badge>
              </div>
              <ul className="space-y-1.5 text-xs text-rose-950/90 leading-relaxed">
                <li>
                  • <strong>ללא תגית viewport:</strong> דחיסת דסקטופ על מסכי
                  מובייל בניגוד להעדפת המובייל של גוגל (63%–73% מהגולשים בנייד).
                </li>
                <li>
                  • <strong>מערכת סוף-חיים (EOL מ-2012):</strong> סיכוני אבטחה
                  ועדכוני תוכן ידניים בקוד HTML חשוף.
                </li>
                <li>
                  • <strong>דאטה לא מובנה:</strong> קישורי וואטסאפ שבורים ורשימות
                  טקסט ללא סינון עיר/שפה.
                </li>
              </ul>
            </Card>

            <Card className="border-emerald-300 bg-emerald-50/70 p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-950 font-extrabold text-sm">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>התשתית החדשה: Next.js SSG/ISR + Supabase + RLS</span>
                </div>
                <Badge variant="hebrew">פעיל ומוגן</Badge>
              </div>
              <ul className="space-y-1.5 text-xs text-emerald-950/90 leading-relaxed">
                <li>
                  • <strong>Mobile-First אמיתי + Edge CDN:</strong> טעינה
                  מיידית ב-<bdi dir="ltr">390x844</bdi>, נגישות RTL מלאה ותאימות
                  Core Web Vitals.
                </li>
                <li>
                  • <strong>אבטחת מסד נתונים (RLS):</strong> הפרדה מלאה בין
                  הטבות ציבוריות לנתוני מטיילים וסלפי פרטיים ב-Supabase Storage.
                </li>
                <li>
                  • <strong>הפניות 301 אוטומטיות:</strong> שימור 100% מסמכות
                  הדומיין ודירוגי #1–#3 בגוגל.
                </li>
              </ul>
            </Card>
          </div>

          {/* Clickable 301 & SEO Verification Links */}
          <Card className="p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-foreground">
                בדיקה חיה של הפניות 301 וקובצי אינדוקס (לחיץ)
              </h2>
              <Badge variant="secondary">לחצו לפתיחה ואימות היעד</Badge>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {SEO_VERIFICATION_LINKS.map((item) => (
                <a
                  key={item.from}
                  href={item.from}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col justify-between gap-1.5 rounded-xl border border-border bg-background p-3 hover:border-primary/60 hover:bg-muted/40 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <code
                      dir="ltr"
                      className="text-xs font-extrabold text-primary truncate"
                    >
                      <bdi dir="ltr">{item.from}</bdi>
                    </code>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    <span>יעד: </span>
                    <code dir="ltr" className="font-semibold text-foreground">
                      <bdi dir="ltr">{item.to}</bdi>
                    </code>
                  </div>
                  <div className="text-[11px] font-medium text-muted-foreground">
                    {item.note}
                  </div>
                </a>
              ))}
            </div>
          </Card>

          {/* Before / After Broken WhatsApp URL Sanitizer Demo */}
          <Card className="p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Wrench
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <h2 className="text-base font-extrabold text-foreground">
                  ניקוי אוטומטי של קישורי וואטסאפ שבורים מ-Joomla
                </h2>
              </div>
              <Badge variant="accent">תיקון %20 ו-%E2%81%A9</Badge>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              באתר הקיים נמצאו קישורי וואטסאפ שנשברו בנייד בגלל רווחים (
              <code dir="ltr">%20</code>) ותווי כיווניות נסתרים (
              <code dir="ltr">%E2%81%A9</code>). נסו לערוך את הקישור השבור ולראות
              את הפלט הנקי שמייצרת המערכת:
            </p>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="space-y-1.5 rounded-xl border border-rose-200 bg-rose-50/70 p-3">
                <label
                  htmlFor="admin-dirty-wa"
                  className="block text-xs font-extrabold text-rose-900"
                >
                  לפני הניקוי (קישור מזוהם מג׳ומלה):
                </label>
                <input
                  id="admin-dirty-wa"
                  type="text"
                  dir="ltr"
                  value={dirtyWaInput}
                  onChange={(e) => setDirtyWaInput(e.target.value)}
                  className="h-9 w-full rounded-lg border border-rose-300 bg-white px-2.5 font-mono text-xs text-rose-950"
                />
                <div className="text-[11px] text-rose-800">
                  מכיל <code dir="ltr">%20</code> / <code dir="ltr">%E2%81%A9</code>{" "}
                  שמונעים מפתיחת אפליקציית WhatsApp.
                </div>
              </div>

              <div className="space-y-1.5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
                <div className="text-xs font-extrabold text-emerald-900">
                  אחרי ניקוי אוטומטי (תקין לחלוטין):
                </div>
                <div
                  dir="ltr"
                  className="rounded-lg border border-emerald-300 bg-white p-2 font-mono text-[11px] text-emerald-950 break-all"
                >
                  {cleanedWaPreview.url || "הזן ספרות כדי ליצור קישור תקין"}
                </div>
                <div className="text-[11px] text-emerald-800">
                  מספר נקי:{" "}
                  <code dir="ltr" className="font-bold">
                    {cleanedWaPreview.digits || "—"}
                  </code>{" "}
                  • כולל הודעת הטבה מקודדת בשפת העסק.
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
