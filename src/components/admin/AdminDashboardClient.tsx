"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  CreditCard,
  Database,
  ExternalLink,
  FileEdit,
  Globe,
  PlusCircle,
  RotateCcw,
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
import {
  Bdi,
  EASE_OUT,
  SPRING_SNAPPY,
} from "@/components/motion/MotionPrimitives";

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
    to: "/muchicard/brazil",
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
  const [demoWarningsAdded, setDemoWarningsAdded] = React.useState<
    { title: string; city: string; details: string }[]
  >([]);

  const [newBizName, setNewBizName] = React.useState("");
  const [newBizCity, setNewBizCity] = React.useState("קוסקו");
  const [newBizDiscount, setNewBizDiscount] = React.useState("15% הנחה ללילה");
  const [newBizLang, setNewBizLang] = React.useState("מענה בעברית");

  const [newWarnTitle, setNewWarnTitle] = React.useState("");
  const [newWarnCity, setNewWarnCity] = React.useState("קוסקו (פרו)");
  const [newWarnDetails, setNewWarnDetails] = React.useState("");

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

  const resetDemoState = () => {
    setApplications(
      initialApplications.map((app) => ({
        ...app,
        status: "pending_review",
      }))
    );
    setDemoBenefitsAdded([]);
    setDemoWarningsAdded([]);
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

  const handleAddDemoWarning = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWarnTitle.trim() || !newWarnDetails.trim()) return;
    setDemoWarningsAdded((prev) => [
      {
        title: newWarnTitle.trim(),
        city: newWarnCity,
        details: newWarnDetails.trim(),
      },
      ...prev,
    ]);
    setNewWarnTitle("");
    setNewWarnDetails("");
  };

  const pendingCount = applications.filter(
    (a) => a.status === "pending_review"
  ).length;
  const approvedCount = applications.filter(
    (a) => a.status === "approved"
  ).length;
  const insuranceLeadsCount = applications.filter(
    (a) => a.wantsInsuranceQuote
  ).length;

  const tabs: {
    id: AdminTabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: "muchicard-queue",
      label: `תור אישור מוצ׳יקארד (${pendingCount})`,
      icon: UserCheck,
    },
    {
      id: "benefits-cms",
      label: "ניהול הטבות ודיס-המלצות",
      icon: PlusCircle,
    },
    {
      id: "guides-cms",
      label: "עורך מדריכי מדינות",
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
      <Card className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>הדגמה לבעלי מוצ׳ילר ולצוות העורכים</span>
            </Badge>
            <Badge variant="secondary">
              <Database className="h-3 w-3" aria-hidden="true" />
              <span>
                <Bdi>Next.js SSG/ISR + Supabase RLS + Grow Webhook</Bdi>
              </span>
            </Badge>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={resetDemoState}
            className="h-auto min-h-10 sm:min-h-9 gap-1.5 text-xs font-bold"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>איפוס הדגמה</span>
          </Button>
        </div>

        <div className="space-y-1.5">
          <h1 className="flex flex-wrap items-center gap-2 text-2xl font-extrabold text-foreground sm:text-3xl">
            <span>מרכז השליטה של צוות מוצ׳ילר</span>
            <code
              dir="ltr"
              className="rounded-lg border border-border bg-muted px-2.5 py-0.5 font-mono text-base font-bold text-primary sm:text-lg"
            >
              /admin
            </code>
          </h1>
          <p className="max-w-3xl text-xs sm:text-sm text-muted-foreground leading-relaxed">
            מחליף את מערכת <Bdi>Joomla 1.5 + PHP 5.3.29</Bdi> הישנה בממשק
            ניהול מודרני בעברית: בלי קוד, בלי להצליב ידנית מיילים מ-
            <Bdi>Grow</Bdi> ובלי לעצב כרטיסי <Bdi>JPG</Bdi> ידנית. כל שינוי
            מתעדכן מיידית באתר המטיילים תוך שמירה מלאה על כתובות ה-
            <Bdi>SEO</Bdi> בגוגל.
          </p>
        </div>
      </Card>

      {/* Top 4-Card KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div
          className={`rounded-xl border p-4 space-y-1.5 transition-colors ${
            pendingCount > 0
              ? "border-accent-soft-border bg-accent-soft text-accent-soft-foreground"
              : "border-nature/25 bg-nature-soft text-nature-soft-foreground"
          }`}
        >
          <div className="flex items-center justify-between gap-2 text-xs font-bold">
            <span>ממתינים לאישור סלפי</span>
            <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          </div>
          <div className="font-heading text-2xl font-extrabold tabular-nums">
            <Bdi>{pendingCount}</Bdi>
          </div>
          <div className="text-xs opacity-90">
            {pendingCount > 0
              ? "מוכנים להנפקה בלחיצה אחת"
              : "כל הבקשות בסבב אושרו"}
          </div>
        </div>

        <div className="rounded-xl border border-vip-surface bg-vip-surface p-4 text-vip-foreground space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-vip-gold">
            <span>כרטיסים שהונפקו בסבב</span>
            <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
          </div>
          <div className="font-heading text-2xl font-extrabold tabular-nums">
            <Bdi>{approvedCount}</Bdi>
          </div>
          <div className="text-xs text-vip-foreground/80">
            מתוך <Bdi>800+</Bdi> חברי מועדון פעילים
          </div>
        </div>

        <Card className="p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-muted-foreground">
            <span>לידים לביטוח נסיעות</span>
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-primary"
              aria-hidden="true"
            />
          </div>
          <div className="font-heading text-2xl font-extrabold text-foreground tabular-nums">
            <Bdi>{insuranceLeadsCount}</Bdi>
          </div>
          <div className="text-xs text-muted-foreground">
            סימנו בקשה להצעת ביטוח בהרשמה
          </div>
        </Card>

        <Card className="p-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-muted-foreground">
            <span>הפניות 301 פעילות</span>
            <Globe
              className="h-4 w-4 shrink-0 text-nature"
              aria-hidden="true"
            />
          </div>
          <div className="font-heading text-2xl font-extrabold text-foreground tabular-nums">
            <Bdi>28</Bdi>
          </div>
          <div className="text-xs text-muted-foreground">
            כתובות <Bdi>Joomla</Bdi> ישנות מוגנות
          </div>
        </Card>
      </div>

      {/* Animated Tab Bar */}
      <div
        role="tablist"
        aria-label="אזורי הניהול בלוח הבקרה"
        className="flex flex-wrap gap-1.5 rounded-xl border border-border bg-muted p-1.5"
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
              className={`relative inline-flex flex-1 min-w-[150px] items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                isSelected
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="admin-active-tab"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-lg bg-primary"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-start">{tab.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: 1-Click MuchiCard Selfie Approval & Auto-Card Issuance */}
      {activeTab === "muchicard-queue" && (
        <div
          role="tabpanel"
          id="panel-muchicard-queue"
          aria-labelledby="tab-muchicard-queue"
          className="space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-nature/25 bg-nature-soft p-4 text-xs sm:text-sm text-nature-soft-foreground">
            <div className="flex-1 min-w-[240px] leading-relaxed">
              <ShieldCheck
                className="inline h-4 w-4 text-nature me-1.5"
                aria-hidden="true"
              />
              <strong>אוטומציה מלאה מול Grow (משולם):</strong> ברגע שמטייל משלם{" "}
              <Bdi>₪149</Bdi>, מתקבלת הודעת <code dir="ltr">Webhook</code>{" "}
              אוטומטית שמצמידה את אישור התשלום לתמונת הסלפי שלו (בדלי פרטי
              מוגן ב-<Bdi>Supabase Storage</Bdi>). לחיצה אחת על{" "}
              <strong>&quot;אשר ושלח כרטיס&quot;</strong> מייצרת ושולחת את
              כרטיס ה-<Bdi>VIP</Bdi> לוואטסאפ ולמייל בשנייה.
            </div>
            {approvedCount > 0 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={resetDemoState}
                className="h-auto min-h-10 sm:min-h-9 shrink-0 bg-card text-xs font-bold"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>איפוס תור להדגמה</span>
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {applications.map((app) => (
              <motion.div
                key={app.id}
                layout
                transition={{ duration: 0.22, ease: EASE_OUT }}
              >
                <Card
                  className={`flex h-full flex-col justify-between p-4 space-y-4 transition-colors ${
                    app.status === "approved"
                      ? "border-nature/30 bg-nature-soft/30"
                      : ""
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-muted-foreground">
                        <Bdi>{app.id}</Bdi>
                      </span>
                      <Badge
                        variant={
                          app.status === "approved" ? "hebrew" : "accent"
                        }
                      >
                        {app.status === "approved"
                          ? "הונפק ונשלח אוטומטית"
                          : "ממתין לאישור סלפי"}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-3">
                      <div
                        className="relative flex h-14 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-primary/25 bg-primary-soft text-primary-soft-foreground"
                        aria-label={`תמונת סלפי של ${app.fullNameEn}`}
                      >
                        <svg
                          viewBox="0 0 36 42"
                          fill="none"
                          aria-hidden="true"
                          className="h-11 w-10 text-primary/40"
                        >
                          <circle cx="18" cy="14" r="6.5" fill="currentColor" />
                          <path
                            d="M6 38c0-6.627 5.373-12 12-12s12 5.373 12 12"
                            fill="currentColor"
                          />
                        </svg>
                        <span className="absolute bottom-0.5 start-0.5 rounded bg-card/90 px-1 py-px text-[10px] font-black leading-none text-primary-soft-foreground">
                          {app.avatarInitials}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`absolute top-1 end-1 h-2 w-2 rounded-full ring-2 ring-card ${
                            app.status === "approved" ? "bg-nature" : "bg-accent"
                          }`}
                        />
                      </div>
                      <div className="min-w-0">
                        <div
                          dir="ltr"
                          className="truncate text-sm font-extrabold text-foreground text-end"
                        >
                          {app.fullNameEn}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          <Bdi>{app.phone}</Bdi> · {app.submittedAt}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg border border-border bg-muted/60 p-3 text-xs space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-muted-foreground">
                          סטטוס <Bdi>Grow</Bdi>:
                        </span>
                        <span className="font-bold text-nature">
                          שולם <Bdi>₪149</Bdi> (
                          <Bdi>{app.growTransactionId}</Bdi>)
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-muted-foreground">
                          ליד לביטוח:
                        </span>
                        <span className="font-bold text-foreground">
                          {app.wantsInsuranceQuote
                            ? "מעוניין בהצעה לביטוח"
                            : "ללא בקשה"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    {app.status === "pending_review" ? (
                      <motion.div
                        key="approve-btn"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: EASE_OUT }}
                      >
                        <Button
                          type="button"
                          variant="whatsapp"
                          onClick={() => approveAndSendCard(app.id)}
                          className="w-full sm:w-auto min-h-11 sm:min-h-10 font-extrabold"
                        >
                          <Send
                            className="h-3.5 w-3.5 rtl:rotate-180"
                            aria-hidden="true"
                          />
                          <span>אשר סלפי ושלח כרטיס אוטומטית</span>
                        </Button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="approved-state"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={SPRING_SNAPPY}
                        className="flex h-10 items-center justify-center gap-1.5 rounded-lg border border-nature/25 bg-nature-soft text-xs font-extrabold text-nature-soft-foreground"
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>הכרטיס נשלח למייל ולוואטסאפ!</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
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
          <div className="lg:col-span-5 space-y-4">
            <Card className="p-5 space-y-4">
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
                    className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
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
                      className="h-10 w-full rounded-lg border border-border bg-background px-2.5 text-sm"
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
                      className="h-10 w-full rounded-lg border border-border bg-background px-2.5 text-sm"
                    >
                      <option value="מענה בעברית">מענה בעברית</option>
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
                    className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                  />
                </div>

                <Button
                  type="submit"
                  variant="default"
                  className="w-full sm:w-auto min-h-11 sm:min-h-10 font-extrabold"
                >
                  שמור ופרסם מיד באינדקס מוצ׳יקארד
                </Button>
              </form>
            </Card>

            <Card className="border-danger/25 p-5 space-y-3">
              <div className="flex items-center gap-2">
                <ShieldAlert
                  className="h-4 w-4 shrink-0 text-danger"
                  aria-hidden="true"
                />
                <h2 className="text-base font-extrabold text-foreground">
                  פרסום דיס-המלצה / אזהרת בטיחות (ניסוי חי)
                </h2>
              </div>
              <form onSubmit={handleAddDemoWarning} className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label
                      htmlFor="admin-warn-title"
                      className="block text-xs font-bold text-muted-foreground"
                    >
                      עסק / הונאה לאזהרה
                    </label>
                    <input
                      id="admin-warn-title"
                      type="text"
                      required
                      value={newWarnTitle}
                      onChange={(e) => setNewWarnTitle(e.target.value)}
                      placeholder="למשל: סוכנות מזויפת בכיכר"
                      className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="admin-warn-city"
                      className="block text-xs font-bold text-muted-foreground"
                    >
                      עיר ויעד
                    </label>
                    <select
                      id="admin-warn-city"
                      value={newWarnCity}
                      onChange={(e) => setNewWarnCity(e.target.value)}
                      className="h-10 w-full rounded-lg border border-border bg-background px-2.5 text-sm"
                    >
                      <option value="קוסקו (פרו)">קוסקו (פרו)</option>
                      <option value="לימה (פרו)">לימה (פרו)</option>
                      <option value="בוגוטה (קולומביה)">בוגוטה (קולומביה)</option>
                      <option value="ריו דה ז׳נרו (ברזיל)">ריו דה ז׳נרו (ברזיל)</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="admin-warn-details"
                    className="block text-xs font-bold text-muted-foreground"
                  >
                    תקציר האזהרה למטיילים
                  </label>
                  <input
                    id="admin-warn-details"
                    type="text"
                    required
                    value={newWarnDetails}
                    onChange={(e) => setNewWarnDetails(e.target.value)}
                    placeholder="למשל: גובים מקדמה ללא כרטיס כניסה אמיתי למאצ׳ו פיצ׳ו"
                    className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                  />
                </div>
                <Button
                  type="submit"
                  variant="outline"
                  className="w-full sm:w-auto min-h-11 sm:min-h-10 border-danger/30 bg-danger-soft text-danger-foreground hover:bg-danger/15 font-extrabold"
                >
                  פרסם דיס-המלצה / אזהרת בטיחות
                </Button>
              </form>
            </Card>
          </div>

          <Card className="lg:col-span-7 p-5 space-y-4">
            <div className="space-y-1.5">
              <h2 className="text-base font-extrabold text-foreground">
                תצוגת הטבלה המובנית ב-<Bdi>Supabase</Bdi> (מחליפה את דפי הטקסט
                בג׳ומלה)
              </h2>
              <p className="text-xs text-muted-foreground">
                כל <Bdi>800+</Bdi> העסקים מיובאים אוטומטית מהאתר הקיים לטבלה
                נקייה שניתנת לחיפוש, עריכה או כיבוי בלחיצת כפתור:
              </p>
            </div>

            <div className="space-y-2">
              {demoBenefitsAdded.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-nature/25 bg-nature-soft px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-extrabold text-nature-soft-foreground">
                      חדש! {item.name}
                    </span>{" "}
                    <span className="text-nature-soft-foreground/85">
                      · {item.city} · {item.lang}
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
                  lang: "מענה בעברית",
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
                  lang: "מענה בעברית",
                },
              ].map((row) => (
                <div
                  key={row.name}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-bold text-foreground">
                      {row.name}
                    </span>{" "}
                    <span className="text-muted-foreground">
                      · {row.city} · {row.lang}
                    </span>
                  </div>
                  <Badge variant="outline">{row.discount}</Badge>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-border pt-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold text-danger-foreground">
                  דיס-המלצות ואזהרות בטיחות פעילות באתר
                </h3>
                <Badge variant="danger">
                  <Bdi>{demoWarningsAdded.length + 1}</Bdi> פעילות
                </Badge>
              </div>
              {demoWarningsAdded.map((warn, idx) => (
                <div
                  key={`${warn.title}-${idx}`}
                  className="space-y-1 rounded-lg border border-danger/30 bg-danger-soft px-3.5 py-2.5 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-extrabold text-danger-foreground">
                      חדש! {warn.title}
                    </span>
                    <span className="text-danger font-semibold">
                      {warn.city}
                    </span>
                  </div>
                  <p className="text-danger-foreground/90">{warn.details}</p>
                </div>
              ))}
              <div className="space-y-1 rounded-lg border border-danger/20 bg-background px-3.5 py-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-danger-foreground">
                    סוכנויות רחוב לא מורשות בפלאסה דה ארמס
                  </span>
                  <span className="text-muted-foreground">קוסקו (פרו)</span>
                </div>
                <p className="text-muted-foreground">
                  אין להזמין טרקים או רפטינג מאנשים ברחוב ללא משרד מסודר והמלצה מאומתת במוצ׳יקארד.
                </p>
              </div>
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
                  עורך מדריך מדינה בעברית (כמו מסמך וורד נקי — ללא{" "}
                  <Bdi>HTML</Bdi> מסובך)
                </h2>
                <p className="text-xs text-muted-foreground">
                  שמירת שינוי מרעננת את העמוד הסטטי בשרתי ה-<Bdi>CDN</Bdi> תוך
                  שבריר שנייה (<Bdi>ISR</Bdi>) ושומרת אוטומטית על ההפניה מ-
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
                  כותרת <Bdi>SEO</Bdi> לגוגל (<Bdi>Title</Bdi>)
                </label>
                <input
                  id="admin-seo-title"
                  type="text"
                  defaultValue="פרו — מפה, מסלולים, מזג אוויר, פירוט ערים ואטרקציות | מוצ׳ילר"
                  className="h-10 w-full rounded-lg border border-border bg-background px-3 text-xs font-semibold"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="admin-affiliate-url"
                  className="block text-xs font-bold text-muted-foreground"
                >
                  קישור שותף משויך לפרק התחבורה (<Bdi>MuchiBus Affiliate</Bdi>)
                </label>
                <input
                  id="admin-affiliate-url"
                  type="text"
                  dir="ltr"
                  defaultValue="https://muchibus.bookaway.com/?offer_id=34&aff_id=2490"
                  className="h-10 w-full rounded-lg border border-border bg-background px-3 font-mono text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="admin-guide-body"
                className="block text-xs font-bold text-muted-foreground"
              >
                תוכן פרק (עריכה נקייה בעברית): כללי בטיחות ורופא עד ההוסטל
              </label>
              <textarea
                id="admin-guide-body"
                rows={4}
                defaultValue="חוק ברזל למטיילים בפרו: לעולם לא יוצאים לטרק עצמאי לבד בהווארז או בקוסקו! יוצאים בקבוצה של לפחות 3 מטיילים ומצטיידים במכשיר לווייני Magnus. להזמנת רופא מוכר בביטוח ישירות לחדר בהוסטל לחצו על כפתור הוואטסאפ."
                className="w-full rounded-lg border border-border bg-background p-3 text-xs sm:text-sm leading-relaxed"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button
                type="button"
                onClick={() => {
                  setGuideSavedToast(true);
                  setTimeout(() => setGuideSavedToast(false), 2500);
                }}
                className="w-full sm:w-auto min-h-11 sm:min-h-10 font-extrabold"
              >
                שמור ועדכן עמוד חי ב-<Bdi>CDN</Bdi>
              </Button>

              {guideSavedToast && (
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-nature">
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
            <Card className="border-danger/25 bg-danger-soft p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-danger-foreground font-extrabold text-sm">
                  <ShieldAlert
                    className="h-4 w-4 shrink-0 text-danger"
                    aria-hidden="true"
                  />
                  <span>
                    השרת הישן: <Bdi>Joomla 1.5 + PHP 5.3.29</Bdi>
                  </span>
                </div>
                <Badge variant="danger">דורש החלפה דחופה</Badge>
              </div>
              <ul className="space-y-1.5 text-xs text-danger-foreground/90 leading-relaxed">
                <li>
                  • <strong>ללא תגית viewport:</strong> דחיסת דסקטופ על מסכי
                  מובייל בניגוד להעדפת המובייל של גוגל (63%–73% מהגולשים בנייד).
                </li>
                <li>
                  • <strong>מערכת סוף-חיים (EOL מ-2012):</strong> סיכוני אבטחה
                  ועדכוני תוכן ידניים בקוד <Bdi>HTML</Bdi> חשוף.
                </li>
                <li>
                  • <strong>דאטה לא מובנה:</strong> קישורי וואטסאפ שבורים
                  ורשימות טקסט ללא סינון עיר/שפה.
                </li>
              </ul>
            </Card>

            <Card className="border-nature/25 bg-nature-soft p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-nature-soft-foreground font-extrabold text-sm">
                  <ShieldCheck
                    className="h-4 w-4 shrink-0 text-nature"
                    aria-hidden="true"
                  />
                  <span>
                    התשתית החדשה: <Bdi>Next.js SSG/ISR + Supabase + RLS</Bdi>
                  </span>
                </div>
                <Badge variant="hebrew">פעיל ומוגן</Badge>
              </div>
              <ul className="space-y-1.5 text-xs text-nature-soft-foreground/90 leading-relaxed">
                <li>
                  • <strong>Mobile-First אמיתי + Edge CDN:</strong> טעינה
                  מיידית ב-<Bdi>390x844</Bdi>, נגישות <Bdi>RTL</Bdi> מלאה
                  ותאימות מלאה למדדי{" "}
                  <span className="whitespace-nowrap">
                    <Bdi>Core Web Vitals</Bdi>.
                  </span>
                </li>
                <li>
                  • <strong>אבטחת מסד נתונים (RLS):</strong> הפרדה מלאה בין
                  הטבות ציבוריות לנתוני מטיילים וסלפי ב-
                  <Bdi>Supabase Storage</Bdi> פרטי ומוגן.
                </li>
                <li>
                  • <strong>הפניות 301 אוטומטיות:</strong> שימור 100% מסמכות
                  הדומיין ודירוגי <Bdi>#1–#3</Bdi> בגוגל.
                </li>
              </ul>
            </Card>
          </div>

          {/* Hub & Spoke + GSC 1:1 SEO Cutover Protocol */}
          <Card className="p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <h2 className="text-base font-extrabold text-foreground">
                  פרוטוקול שימור דירוגי <Bdi>SEO</Bdi> במעבר לדומיין (
                  <Bdi>Hub &amp; Spoke</Bdi>)
                </h2>
              </div>
              <Badge variant="secondary">אפס אובדן תנועה אורגנית</Badge>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-lg border border-border bg-muted/50 p-3.5 space-y-1">
                <div className="text-xs font-extrabold text-foreground">
                  1. שמירת עמודי טראפיק 1-ל-1 לפי <Bdi>GSC</Bdi>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  לפני ה-<Bdi>Cutover</Bdi> מייצאים מ-Google Search Console כל
                  כתובת שמביאה קליקים או קישורים חיצוניים: מאמרי ערים/טרקים
                  חזקים נשמרים כעמודי עומק (<Bdi>/countries/[slug]/[topic]</Bdi>
                  ) עם <Bdi>Title</Bdi> ו-<Bdi>H1</Bdi> ייעודיים — ללא איחוד
                  עיוור.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-muted/50 p-3.5 space-y-1">
                <div className="text-xs font-extrabold text-foreground">
                  2. קישוריות פנימית ו-0 שרשראות <Bdi>301</Bdi>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  מפת ההפניות ב-<Bdi>Supabase</Bdi> + <Bdi>Edge Middleware</Bdi>{" "}
                  ממפה כל כתובת <Bdi>.html</Bdi> ישנה בקפיצה אחת בלבד, לצד
                  קישורים פנימיים בין מדינות סמוכות (״היעד הבא במסלול״)
                  לזרימת סמכות מלאה.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-muted/50 p-3.5 space-y-1">
                <div className="text-xs font-extrabold text-foreground">
                  3. ניטור <Bdi>404</Bdi> חי ל-30 יום + <Bdi>WebP</Bdi>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  בדיקת <Bdi>Staging</Bdi> סגורה ב-<Bdi>noindex</Bdi>, לוגר{" "}
                  <Bdi>404</Bdi> אוטומטי בחודש הראשון לתפיסה מיידית של כתובות
                  היסטוריות מפורומים, והגשת <Bdi>sitemap.xml</Bdi> נקי עם{" "}
                  <Bdi>next/image</Bdi>.
                </p>
              </div>
            </div>
          </Card>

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
                      <Bdi>{item.from}</Bdi>
                    </code>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 text-muted-foreground rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    <span>יעד: </span>
                    <code dir="ltr" className="font-semibold text-foreground">
                      <Bdi>{item.to}</Bdi>
                    </code>
                  </div>
                  <div className="text-xs font-medium text-muted-foreground">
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
                  ניקוי אוטומטי של קישורי וואטסאפ שבורים מ-<Bdi>Joomla</Bdi>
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
              <div className="space-y-1.5 rounded-xl border border-danger/25 bg-danger-soft p-3">
                <label
                  htmlFor="admin-dirty-wa"
                  className="block text-xs font-extrabold text-danger-foreground"
                >
                  לפני הניקוי (קישור מזוהם מג׳ומלה):
                </label>
                <input
                  id="admin-dirty-wa"
                  type="text"
                  dir="ltr"
                  value={dirtyWaInput}
                  onChange={(e) => setDirtyWaInput(e.target.value)}
                  className="h-9 w-full rounded-lg border border-danger/25 bg-card px-2.5 font-mono text-xs text-danger-foreground"
                />
                <div className="text-xs text-danger-foreground/85">
                  מכיל <code dir="ltr">%20</code> /{" "}
                  <code dir="ltr">%E2%81%A9</code> שמונעים מפתיחת אפליקציית{" "}
                  <Bdi>WhatsApp</Bdi>.
                </div>
              </div>

              <div className="space-y-1.5 rounded-xl border border-nature/25 bg-nature-soft p-3">
                <div className="text-xs font-extrabold text-nature-soft-foreground">
                  אחרי ניקוי אוטומטי (תקין לחלוטין):
                </div>
                <div
                  dir="ltr"
                  className="rounded-lg border border-nature/25 bg-card p-2 font-mono text-xs text-nature-soft-foreground break-all"
                >
                  {cleanedWaPreview.url || "הזן ספרות כדי ליצור קישור תקין"}
                </div>
                <div className="text-xs text-nature-soft-foreground/85">
                  מספר נקי:{" "}
                  <code dir="ltr" className="font-bold">
                    {cleanedWaPreview.digits || "—"}
                  </code>{" "}
                  · כולל הודעת הטבה מקודדת בשפת העסק.
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
