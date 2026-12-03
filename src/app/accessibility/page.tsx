import type { Metadata } from "next";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  CheckCircle2,
  Info,
  Keyboard,
} from "lucide-react";

export const metadata: Metadata = {
  title: "הצהרת נגישות | מוצ׳ילר",
  description:
    "הצהרת הנגישות של פורטל מוצ׳ילר בהתאם לתקן הישראלי ת״י 5568 והנחיות WCAG 2.0 ברמה AA, כולל פירוט התאמות הנגישות המובנות בקוד האתר.",
  alternates: {
    canonical: "/accessibility",
  },
};

const BUILT_IN_FEATURES = [
  {
    title: "ניווט מלא במקלדת וקישור דילוג לתוכן",
    detail:
      "האתר תומך בהפעלה מלאה באמצעות המקלדת בלבד (Tab, Shift+Tab, Enter, Space, Escape), כולל קישור \"דלג לתוכן המרכזי\" (Skip to Content) ומצבי מיקוד (focus-visible) ברורים ובולטים.",
  },
  {
    title: "מבנה סמנטי והיררכיית כותרות תקינה",
    detail:
      "שימוש מדויק באזורי ציון דרך סמנטיים (header, nav, main, footer, article, section) ובכותרות היררכיות תקינות, עם כותרת ראשית יחידה (h1) בכל עמוד.",
  },
  {
    title: "תמיכה בקוראי מסך ותכונות ARIA",
    detail:
      "הגדרת תכונות ARIA מתאימות בתפריטים, מסננים, לשוניות, חלונות דו-שיח ואקורדיונים, כדי לספק הקשר מלא ומשוב מדויק לטכנולוגיות מסייעות.",
  },
  {
    title: "רכיבים טבעיים נגישים (<dialog> ו-<details>)",
    detail:
      "שימוש ברכיבי HTML טבעיים עבור חלונות צפים (native dialog עם לכידת מיקוד וסגירה ב-Escape) ותיבות מידע מתרחבות (details/summary) לטובת נגישות מיטבית ללא תלות בסקריפטים מורכבים.",
  },
  {
    title: "תמיכה מלאה בכיווניות RTL ובידוד דו-כיווני (<bdi>)",
    detail:
      "פריסת ממשק לוגית מלאה בעברית מימין לשמאל, תוך שימוש בתגיות bdi לבידוד שמות באנגלית, כתובות אינטרנט, מספרים ותאריכים בתוך משפטים בעברית.",
  },
  {
    title: "ניגודיות צבעים גבוהה וקריאות",
    detail:
      "מערכת הצבעים והטיפוגרפיה תוכננה לשמור על יחס ניגודיות תקני בין טקסט לרקע בכל הרכיבים, הכפתורים והתגים, במובייל ובדסקטופ.",
  },
  {
    title: "התאמה להעדפת הפחתת תנועה (prefers-reduced-motion)",
    detail:
      "כיבוד מלא של הגדרת המשתמש להפחתת אנימציות ותנועה ברמת המערכת (CSS ומנוע האנימציות), למניעת אי-נוחות או סחרחורת.",
  },
  {
    title: "טקסט חלופי תיאורי לתמונות (alt)",
    detail:
      "כל התמונות המהותיות באתר כוללות תיאור alt ענייני ומדויק בעברית, בעוד אלמנטים דקורטיביים מסומנים בהתאם כדי לא להעמיס על קוראי מסך.",
  },
];

export default function AccessibilityPage() {
  return (
    <div
      dir="rtl"
      lang="he"
      className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 space-y-8"
    >
      <header className="space-y-3 border-b border-border pb-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-soft-foreground">
          <Accessibility className="h-3.5 w-3.5" aria-hidden="true" />
          <span>נגישות ושוויון הזדמנויות</span>
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground">
          הצהרת נגישות — תקן ישראלי ת״י 5568
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
          אנו בפורטל <strong className="text-foreground">מוצ׳ילר</strong> רואים
          חשיבות עליונה בהנגשת המידע, המדריכים והשירותים שלנו עבור מטיילות
          ומטיילים עם מוגבלות, ופועלים לאפשר חוויית גלישה שוויונית, מכובדת,
          עצמאית ונוחה לכלל הגולשים.
        </p>
      </header>

      <section
        aria-labelledby="standard-heading"
        className="rounded-xl border border-border bg-card p-5 sm:p-6 space-y-3"
      >
        <h2
          id="standard-heading"
          className="font-heading text-lg sm:text-xl font-bold text-foreground"
        >
          עמידה בתקן הישראלי <bdi dir="ltr">IS 5568</bdi> והנחיות{" "}
          <bdi dir="ltr">WCAG 2.0 AA</bdi>
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          האתר תוכנן ונבנה מתוך מחויבות לעמידה בדרישות תקנות שוויון זכויות
          לאנשים עם מוגבלות (התאמות נגישות לשירות), תשע״ג-2013, ובהתאם להמלצות
          התקן הישראלי ת״י 5568 לנגישות תכנים באינטרנט ברמה{" "}
          <bdi dir="ltr">AA</bdi> ולמסמך הבינלאומי{" "}
          <bdi dir="ltr">WCAG 2.0</bdi> של ארגון <bdi dir="ltr">W3C</bdi>.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          בדיקות הנגישות מבוצעות בסביבות דפדפן מודרניות בדסקטופ ובמובייל, תוך
          שאיפה לתאימות מלאה בקוראי מסך נפוצים וניווט מלא ללא עכבר.
        </p>
      </section>

      <section
        aria-labelledby="code-accessibility-heading"
        className="rounded-xl border border-border bg-card p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
            <Keyboard className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h2
              id="code-accessibility-heading"
              className="font-heading text-lg sm:text-xl font-bold text-foreground"
            >
              נגישות מובנית בקוד האתר — ללא הסתמכות בלעדית על תוסף צף
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              בניגוד לפתרונות המסתמכים על ווידג׳ט חיצוני צף בלבד, הנגישות
              במוצ׳ילר מהונדסת ישירות בתוך ארכיטקטורת הקוד, המבנה הסמנטי
              והעיצוב של האתר:
            </p>
          </div>
        </div>

        <ul className="space-y-3 pt-1">
          {BUILT_IN_FEATURES.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-2.5 text-sm leading-relaxed"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div>
                <span className="font-semibold text-foreground">
                  {item.title}:{" "}
                </span>
                <span className="text-muted-foreground">{item.detail}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <aside
        aria-labelledby="coordinator-note-heading"
        className="rounded-xl border border-border bg-muted p-4 sm:p-5 space-y-3"
      >
        <div className="flex items-start gap-2.5">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <div className="space-y-2">
            <h2
              id="coordinator-note-heading"
              className="font-heading text-base font-bold text-foreground"
            >
              פרטי רכז/ת נגישות ופניות בנושא נגישות
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              פרטי הקשר המלאים של רכז/ת הנגישות של מוצ׳ילר (שם מלא, מספר טלפון
              ישיר וכתובת דוא״ל ייעודית) יוזנו ויעודכנו בעמוד זה בתיאום עם בעלי
              האתר לפני העלייה המלאה לאוויר (<bdi dir="ltr">Production</bdi>).
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              אם נתקלתם בקושי בגלישה או בפער נגישות כלשהו בעמוד מסוים, נשמח
              לקבל פנייה ולטפל בכך בהקדם דרך עמוד יצירת הקשר.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/tools#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>יצירת קשר ופנייה למוצ׳ילר</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-background transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>חזרה לדף הבית</span>
          </Link>
        </div>
      </aside>
    </div>
  );
}
