import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock, Scale, ShieldCheck } from "lucide-react";
import { SectionBand } from "@/components/ui/section-band";

const PAGE_TITLE = "מדיניות פרטיות ותיקון 13";
const PAGE_DESCRIPTION =
  "מדיניות הפרטיות וחובת היידוע של פורטל מוצ׳ילר בהתאם לתיקון 13 לחוק הגנת הפרטיות: איסוף מידע למוצ׳יקארד, אחסון מאובטח, העברה לצדדים שלישיים וזכויות המשתמש.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "מוצ׳ילר - דרום ומרכז אמריקה",
    url: "/privacy",
    title: `${PAGE_TITLE} | מוצ׳ילר`,
    description: PAGE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | מוצ׳ילר`,
    description: PAGE_DESCRIPTION,
  },
};

export default function PrivacyPage() {
  return (
    <div dir="rtl" lang="he" className="bg-background">
      <SectionBand
        surface="white"
        bordered={false}
        padding="compact"
        className="sm:py-12"
        containerClassName="max-w-3xl"
      >
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-lg bg-primary-soft px-3 py-1 text-xs font-semibold text-primary-soft-foreground">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>פרטיות, אבטחת מידע ושקיפות</span>
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground">
          מדיניות פרטיות ויידוע לפי תיקון 13 לחוק הגנת הפרטיות
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
          מסמך זה מפרט באופן ברור ושקוף אילו פרטים נאספים במסגרת השימוש בפורטל{" "}
          <strong className="text-foreground">מוצ׳ילר</strong> ובמועדון ההטבות{" "}
          <strong className="text-foreground">מוצ׳יקארד</strong>, לאילו מטרות
          הם משמשים, כיצד הם נשמרים ומהן זכויותיכם על פי דין.
        </p>
      </header>
      </SectionBand>

      <SectionBand surface="slate" containerClassName="max-w-3xl space-y-6">

      <section
        aria-labelledby="scope-heading"
        className="rounded-xl border border-card-edge bg-card p-5 shadow-card sm:p-6 space-y-3"
      >
        <h2
          id="scope-heading"
          className="font-heading text-lg sm:text-xl font-bold text-foreground"
        >
          1. מטרת איסוף המידע והיקפו (הרשמה למוצ׳יקארד)
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          בעת הרשמה למועדון מוצ׳יקארד (<bdi dir="ltr">MuchiCard</bdi>), נאספים
          הפרטים הבאים לצורך הנפקת כרטיס ההטבות האישי ואימות זהות בעת מימוש
          הנחות בשטח בלבד:
        </p>
        <ul className="list-disc ps-5 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
          <li>
            שם מלא באנגלית כפי שמופיע בדרכון - להצגה על גבי הכרטיס הדיגיטלי
            והתאמה מול בתי עסק ונותני שירות בדרום ומרכז אמריקה.
          </li>
          <li>
            מספר טלפון וכתובת דוא״ל - לצורך שליחת אישור ההזמנה, פרטי הכרטיס
            ושירות לקוחות במקרה הצורך.
          </li>
          <li>
            צילום סלפי - מיועד אך ורק לשילוב על גבי כרטיס ה-<bdi dir="ltr">VIP</bdi>{" "}
            האישי למניעת שימוש לא מורשה בכרטיס.
          </li>
          <li>
            תיבת סימון אופציונלית (לא מסומנת כברירת מחדל) לקבלת הצעת ביטוח
            נסיעות לתרמילאים. הבחירה הינה רשות מלאה ואינה תנאי להנפקת הכרטיס.
          </li>
        </ul>
      </section>

      <section
        aria-labelledby="third-parties-heading"
        className="rounded-xl border border-card-edge bg-card p-5 shadow-card sm:p-6 space-y-3"
      >
        <h2
          id="third-parties-heading"
          className="font-heading text-lg sm:text-xl font-bold text-foreground"
        >
          2. העברת מידע לצדדים שלישיים
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          מוצ׳ילר אינו מוכר או משכיר מידע אישי לגורמים מסחריים. העברת פרטים
          לצדדים שלישיים מתבצעת אך ורק במידה הנדרשת לביצוע השירות שביקשתם:
        </p>
        <ul className="list-disc ps-5 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">
              סליקת תשלומים (<bdi dir="ltr">Grow / Meshulam</bdi>):
            </strong>{" "}
            פרטי התשלום מועברים ישירות לספק הסליקה המאובטח. פרטי כרטיס האשראי
            אינם נשמרים בשרתי מוצ׳ילר.
          </li>
          <li>
            <strong className="text-foreground">
              שירותי ביטוח נסיעות (<bdi dir="ltr">Safe4You</bdi> ושותפי ביטוח):
            </strong>{" "}
            פרטי יצירת קשר יועברו לצורך הצעת ביטוח נסיעות אך ורק אם המשתמש סימן
            באופן אקטיבי ומפורש את הסכמתו בתיבת הבחירה המתאימה.
          </li>
        </ul>
      </section>

      <section
        aria-labelledby="selfie-storage-heading"
        className="rounded-xl border border-card-edge bg-card p-5 shadow-card sm:p-6 space-y-3"
      >
        <div className="flex items-start gap-2.5">
          <Lock
            className="mt-1 h-4 w-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          <div className="space-y-2">
            <h2
              id="selfie-storage-heading"
              className="font-heading text-lg sm:text-xl font-bold text-foreground"
            >
              3. שמירה מאובטחת של תמונות סלפי ומנגנון מחיקה
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              תמונות הסלפי המועלות במסגרת ההרשמה למוצ׳יקארד נשמרות באחסון פרטי
              ומאובטח עם בקרת גישה מוגבלת, ולעולם אינן מאוחסנות בספריות מדיה
              ציבוריות (<bdi dir="ltr">public media directories</bdi>) ואינן
              חשופות לאינדוקס במנועי חיפוש.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              התמונות נשמרות למשך תקופת תוקף הכרטיס ובהתאם למדיניות השמירה של
              השירות, וקיים מנגנון להסרתן ומחיקתן המלאה על פי בקשת בעל המידע או
              בתום התקופה הנדרשת.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="doctor-separation-heading"
        className="rounded-xl border border-card-edge bg-card p-5 shadow-card sm:p-6 space-y-3"
      >
        <h2
          id="doctor-separation-heading"
          className="font-heading text-lg sm:text-xl font-bold text-foreground"
        >
          4. הפרדה מוחלטת בשירות ״רופא עד ההוסטל״ - ללא איסוף מידע רפואי
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          הקישור לשירות <strong className="text-foreground">״רופא עד ההוסטל״</strong>{" "}
          בפורטל הינו קישור הפניה חיצוני ישיר לוואטסאפ (<bdi dir="ltr">WhatsApp</bdi>
          ) בלבד. באתר מוצ׳ילר לא קיימים טפסים רפואיים, ולא נאסף, מעובד או
          נשמר כל מידע רפואי, אבחנות או תיקים רפואיים של מטיילים דרך האתר.
        </p>
      </section>

      <section
        aria-labelledby="rights-cookies-heading"
        className="rounded-xl border border-card-edge bg-card p-5 shadow-card sm:p-6 space-y-3"
      >
        <h2
          id="rights-cookies-heading"
          className="font-heading text-lg sm:text-xl font-bold text-foreground"
        >
          5. זכויות המשתמש לפי תיקון 13 ושימוש בעוגיות (<bdi dir="ltr">Cookies</bdi>) ומדידה
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          בהתאם להוראות חוק הגנת הפרטיות, התשמ״א-1981 (ותיקון 13 לחוק), עומדות
          לכם הזכויות הבאות ביחס למידע האישי שנאסף עליכם:
        </p>
        <ul className="list-disc ps-5 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
          <li>
            <strong className="text-foreground">זכות עיון:</strong> לעיין במידע
            האישי המוחזק אודותיכם במאגרי השירות.
          </li>
          <li>
            <strong className="text-foreground">זכות תיקון:</strong> לבקש את
            תיקון המידע אם מצאתם שהוא אינו שלם, ברור או מעודכן.
          </li>
          <li>
            <strong className="text-foreground">זכות מחיקה:</strong> לבקש את
            מחיקת המידע האישי (כולל תמונת הסלפי) בכפוף לחובות שמירה חוקיות
            וחשבונאיות החלות על העסקה.
          </li>
        </ul>
        <p className="text-sm leading-relaxed text-muted-foreground">
          <strong className="text-foreground">עוגיות וכלי מדידה:</strong> האתר
          עשוי להשתמש בעוגיות תפקודיות חיוניות לצורך פעילות תקינה (כגון שמירת
          העדפות תצוגה וגלישה מאובטחת) ובכלי אנליטיקה ומדידת תנועה מצרפית
          לשיפור חוויית המשתמש. ניתן לנהל או לחסום עוגיות דרך הגדרות הדפדפן בכל
          עת.
        </p>
      </section>

      <aside
        aria-labelledby="legal-disclaimer-heading"
        className="rounded-xl border border-card-edge bg-card p-4 shadow-card sm:p-5 space-y-3"
      >
        <div className="flex items-start gap-2.5">
          <Scale
            className="mt-0.5 h-5 w-5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <div className="space-y-2">
            <h2
              id="legal-disclaimer-heading"
              className="font-heading text-base font-bold text-foreground"
            >
              הבהרה משפטית לפני עלייה לאוויר
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              הנוסח המשפטי הסופי והמחייב של מדיניות הפרטיות ותנאי השימוש כפוף
              לבדיקה ולאישור של היועץ המשפטי מטעם בעלי האתר לפני העלייה המלאה
              לאוויר (<bdi dir="ltr">Production</bdi>), ויעודכן בהתאם לפני
              השקת השירות המסחרית.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/about#contact"
            className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold sm:w-auto text-primary-foreground hover:bg-primary-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>פנייה בנושאי פרטיות ומחיקת מידע</span>
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-card-edge bg-card px-4 text-sm font-semibold text-foreground hover:bg-surface sm:w-auto transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>חזרה לדף הבית</span>
          </Link>
        </div>
      </aside>
      </SectionBand>
    </div>
  );
}
