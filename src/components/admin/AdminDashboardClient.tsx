"use client";

import * as React from "react";
import {
  CheckCircle2,
  Database,
  FileEdit,
  PlusCircle,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import type { MuchicardApplication } from "@/types/muchiler";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AdminDashboardClientProps {
  initialApplications: MuchicardApplication[];
}

export function AdminDashboardClient({
  initialApplications,
}: AdminDashboardClientProps) {
  const [activeTab, setActiveTab] = React.useState<
    "muchicard-queue" | "benefits-cms" | "guides-cms"
  >("muchicard-queue");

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

        <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
          מרכז השליטה של צוות מוצ׳ילר (`/admin`)
        </h1>
        <p className="max-w-3xl text-xs sm:text-sm text-muted-foreground leading-relaxed">
          כך ייראו החיים של צוות מוצ׳ילר ביום שאחרי השדרוג: בלי קוד, בלי להצליב
          ידנית מיילים מ-Grow ובלי לעצב כרטיסי JPG ידנית. כל שינוי כאן מתעדכן
          מיידית באתר המטיילים תוך שמירה אוטומטית על כתובות ה-SEO בגוגל.
        </p>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 pt-2">
          <button
            type="button"
            onClick={() => setActiveTab("muchicard-queue")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
              activeTab === "muchicard-queue"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-muted text-foreground hover:bg-muted/80"
            }`}
          >
            <UserCheck className="h-4 w-4" aria-hidden="true" />
            <span>תור אישור מוצ׳יקארד ({pendingCount} ממתינים)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("benefits-cms")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
              activeTab === "benefits-cms"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-muted text-foreground hover:bg-muted/80"
            }`}
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            <span>ניהול 800+ הטבות ודיס-המלצות</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("guides-cms")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
              activeTab === "guides-cms"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-muted text-foreground hover:bg-muted/80"
            }`}
          >
            <FileEdit className="h-4 w-4" aria-hidden="true" />
            <span>עורך מדריכי מדינות ובאנרים</span>
          </button>
        </div>
      </div>

      {/* TAB 1: 1-Click MuchiCard Selfie Approval & Auto-Card Issuance */}
      {activeTab === "muchicard-queue" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-xs sm:text-sm text-emerald-950">
            <ShieldCheck
              className="inline h-4 w-4 text-emerald-700 me-1.5"
              aria-hidden="true"
            />
            <strong>אוטומציה מלאה מול Grow (משולם):</strong> ברגע שמטייל משלם 149
            ₪, מתקבלת הודעת <code>Webhook</code> אוטומטית שמצמידה את אישור התשלום
            לתמונת הסלפי שלו (השמורה בתיקייה פרטית מוגנת). לחיצה אחת על{" "}
            <strong>&quot;אשר ושלח כרטיס&quot;</strong> מייצרת ושולחת לו את כרטיס ה-VIP
            לוואטסאפ ולמייל בשנייה!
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
                        {app.phone} • {app.submittedAt}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl bg-muted/60 p-2.5 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">סטטוס Grow:</span>
                      <span className="font-extrabold text-emerald-700">
                        שולם 149 ₪ ({app.growTransactionId})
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
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="lg:col-span-5 p-5 space-y-4">
            <h2 className="text-base font-extrabold text-foreground">
              הוספת עסק חדש לאינדקס מוצ׳יקארד (ניסוי חי)
            </h2>
            <form onSubmit={handleAddDemoBenefit} className="space-y-3">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-muted-foreground">
                  שם ההוסטל / האטרקציה בעברית
                </label>
                <input
                  type="text"
                  required
                  value={newBizName}
                  onChange={(e) => setNewBizName(e.target.value)}
                  placeholder="למשל: הוסטל קאסה ישראל"
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-muted-foreground">
                    עיר ויעד
                  </label>
                  <select
                    value={newBizCity}
                    onChange={(e) => setNewBizCity(e.target.value)}
                    className="h-10 w-full rounded-xl border border-border bg-background px-2.5 text-sm"
                  >
                    <option value="קוסקו">קוסקו (פרו)</option>
                    <option value="לימה">לימה (פרו)</option>
                    <option value="ריו דה ז׳נרו">ריו דה ז׳נרו (ברזיל)</option>
                    <option value="בואנוס איירס">בואנוס איירס (ארגנטינה)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-muted-foreground">
                    שפת מענה בוואטסאפ
                  </label>
                  <select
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
                <label className="block text-xs font-bold text-muted-foreground">
                  תגית גובה ההטבה
                </label>
                <input
                  type="text"
                  value={newBizDiscount}
                  onChange={(e) => setNewBizDiscount(e.target.value)}
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm"
                />
              </div>

              <Button type="submit" variant="default" className="w-full font-extrabold">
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
                  className="flex items-center justify-between rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs"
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
                  className="flex items-center justify-between rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-bold text-foreground">{row.name}</span>{" "}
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
        <Card className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-foreground">
                עורך מדריך מדינה בעברית (כמו מסמך וורד נקי — ללא HTML מסובך)
              </h2>
              <p className="text-xs text-muted-foreground">
                שמירת שינוי מרעננת את העמוד הסטטי בשרתי ה-CDN תוך שבריר שנייה
                (ISR) ושומרת אוטומטית על ההפניה מ-<code>/peru/perumain.html</code>
              </p>
            </div>
            <Badge variant="hebrew">SEO מוגן 100% (301 פעיל)</Badge>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-muted-foreground">
                כותרת SEO לגוגל (Title)
              </label>
              <input
                type="text"
                defaultValue="פרו — מפה, מסלולים, מזג אוויר, פירוט ערים ואטרקציות | מוצ׳ילר"
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-xs font-semibold"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-muted-foreground">
                קישור שותף משויך לפרק התחבורה (MuchiBus Affiliate)
              </label>
              <input
                type="text"
                dir="ltr"
                defaultValue="https://muchibus.bookaway.com/?offer_id=34&aff_id=2490"
                className="h-10 w-full rounded-xl border border-border bg-background px-3 font-mono text-xs"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-muted-foreground">
              תוכן פרק: כללי בטיחות ורופא עד ההוסטל (עורך עשיר RTL)
            </label>
            <textarea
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
      )}
    </div>
  );
}
