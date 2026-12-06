# תוכנית אב ומעקב התקדמות — פרויקט מוצ׳ילר (`Muchiler`)

מסמך זה נשמר קבוע בתיקיית הפרויקט כך שכל צ׳אט עתידי יוכל לראות בדיוק מה הושלם ומה השלב הבא.

## שלב נוכחי: POC v4.1 מלוטש (Stage 1–4.15 הושלמו)
- [x] שלבי **Stage 1–4.15** הושלמו במלואם (כולל איחוד ניווט 4 עמודי תווך ב-`src/data/navigation.ts`, עמוד `/community` עצמאי, מיקוד `/tools`, דף בית מהודק עם פס עדכונים קומפקטי ו-4 שותפי דגל לצד מחשבון המט״ח, סרגל תחתון בן 4 טאבים ישירים, מגירת המבורגר בהדר, תשתית ISR ו-301, וביקורת SEO/SSR עם `0` שגיאות). פירוט היסטורי מלא שמור ב-`docs/CHANGELOG.md`.

## השלבים הבאים (אחרי הפגישה עם בעלי מוצ׳ילר)
1. **תשתית Vercel (POC חי + מעבר ל-Pro בפרודקשן):**
   - [x] ה-POC כבר חי ופתוח ציבורית ב-[https://muchiler.vercel.app](https://muchiler.vercel.app) להצגה בנייד ובדסקטופ בפגישה.
   - [ ] מעבר לתוכנית **Vercel Pro** עם העלייה לפרודקשן (תוכנית Hobby של Vercel אינה מותרת לשימוש מסחרי).
2. **הקמת Supabase Production (לאחר חתימת חוזה):** יצירת טבלאות PostgreSQL עם `RLS` מופעל, דלי ציבורי למדיה ודלי פרטי לסלפי, וחיבור `src/lib/data/index.ts` עם `ISR`.
3. **סקריפט הסבת תוכן אוטומטי מ-Joomla / K2 (ללא הזיות AI):** ניקוי HTML ישן ושמירת הטקסט המקורי כ-Source of Truth ב-Supabase עבור כל 27 המדינות ומאות המאמרים + פירוק 800+ עסקי מוצ׳יקארד לטבלה מובנית (כולל קטגוריית `מסעדות`). אם עורכים/מארגנים טקסטים — עבודה במצב `Fact-Lock` (בדיקה אוטומטית שכל מספר/טלפון/מחיר/שם עסק קיים במקור) + תצוגת `Diff` לאישור אנושי ב-`/admin`.
4. **הרשמת `MuchiCard` (שלב א׳ — חבילת הליבה) ומערכת `/admin` אמיתית:** טופס מובייל (`MuchicardSignupModal`) + שמירה ב-`Supabase` (`RLS` + Private Bucket לסלפי) + מעבר ללינק התשלום הקיים של `Grow` (`pay.grow.link/...`) + תצוגת אישור נרשמים מסודרת ב-`/admin` עם אימות מנהלים (`Supabase Auth`), עורך עשיר (`Tiptap` RTL), וחיבור כפתור "שמור" לרענון Cache מיידי (`revalidateContent` / `POST /api/revalidate`).
5. **פרוטוקול SEO ו-Cutover (`Hub & Spoke` + `GSC`):**
   - **זחילה וייצוא מלא + תתי-מאמרים (`Hub & Spoke`):** זחילה מלאה (`Ahrefs Webmaster Tools` חינם / סקריפט זחילה עצמאי / `Screaming Frog` דרך איש המקצוע שלהם) + ייצוא Google Search Console מלא, בניית תבנית תתי-מאמרים (`/countries/[slug]/[topic]`) לשימור 1-ל-1 של מאמרי ערים/טרקים/קרנבל עם טראפיק (ללא איחוד עיוור), וייבוא כלל הכתובות ההיסטוריות מ-Joomla לתוך `src/data/redirects.json` (שכבת `src/proxy.ts` עם חיפוש O(1) ללא DB וללא מגבלת 1,000 הפניות).
   - **אימות 301 אוטומטי לפני Cutover:** הרצת סקריפט הביקורת הקיים (`scripts/audit-site.mjs` / `pnpm audit:seo`, ובפרודקשן עם `--expect-indexable`) על 100% מהכתובות ב-`redirects.json` לאחר ייבוא כתובות `Joomla`, שמוודא שכל כתובת ישנה מחזירה `301` ישיר ליעד שמחזיר `200 OK` (`0` שגיאות `404` ו-`0` שרשראות הפניה), והפקת דוח נקי לאישור (`Sign-off`) של איש המקצוע לפני החלפת ה-DNS.
   - **הגדרות Cutover בפרודקשן (`Canonical`, `Indexing` ו-`Robots`):** הגדרת `NEXT_PUBLIC_SITE_URL=https://www.muchiler.co.il` (או הדומיין הקנוני הסופי) ב-Vercel Production עבור `Canonical`, `sitemap.xml` ו-`JSON-LD`; הגדרת `ALLOW_INDEXING=true` בפרודקשן בלבד (להסרת `noindex`/`X-Robots-Tag` ופתיחת `robots.txt` כולל מדיניות זחלני AI); ווידוא שסביבות Preview/Staging נשארות נעולות ב-`noindex`.
   - **השלמת `Schema Markup (JSON-LD)` (אופציונלי):** הוספת `CollectionPage` + `BreadcrumbList` ל-`/countries` ול-`/tools` (בנוסף ל-`Organization`, `WebSite`, `TouristDestination`, `FAQPage` ו-`BreadcrumbList` שכבר מוטמעים).
   - **בקרת איכות, אבטחה ומעקב אחרי עלייה:** בקרת SEO טכני לפני Cutover מול איש המקצוע שלהם (`0 ₪`) או מומחה חיצוני כתוספת נפרדת + `2–3` שעות `Security Review` ממוקד על `Supabase RLS` ודלי הסלפי הפרטי לפני החלפת `DNS`, תיאום ציפיות מול הבעלים לתנודות קלות בדירוגים במשך 2–4 שבועות לאחר העלייה לאוויר, ולוגר `404` אוטומטי ל-30 הימים הראשונים.
6. **אנליטיקס ומעקב המרות (GA4 / GTM + Events + UTMs + באנרים):** בדיקה האם קיימת מערכת מעקב קליקים פנימית מאחורי `/component/banners/click/*`, חיבור חשבון ה-Google Analytics / Tag Manager הקיים של מוצ׳ילר (לשמירת היסטוריית הנתונים), הוספת מעקב אירועים על קליקים לוואטסאפ במוצ׳יקארד, העתקת קופונים, יציאה לשותפים (`MuchiBus`, `Booking`, `FlyOut`, `Entrada`, `Max`, ביטוח) והרשמה ל-`MuchiCard`, לצד תיוג `UTM` מסודר לקישורים יוצאים.
7. **אופטימיזציית סקייל וניקיון קוד לפני העמסת 800+ עסקים:**
   - [x] העברת אינדקס החיפוש (`getQuickSearchIndex`) מתוך `src/app/layout.tsx` ו-`src/app/page.tsx` לטעינה לפי דרישה (`/api/search` בפתיחת/ריחוף החיפוש), איחוד למסך חיפוש אחיד (`SearchOverlay` + `SearchProvider`), ושדרוג למנוע חיפוש עברי חכם ב-TypeScript (`src/lib/search/engine.ts`).
   - [ ] פיצול שלושת קובצי הקליינט הגדולים (`MuchicardExplorer.tsx`, `AdminDashboardClient.tsx`, `MuchicardSignupModal.tsx`) לתת-קומפוננטות ממוקדות.
   - [ ] עדכון מדיניות בוטי אימון AI ב-`src/app/robots.ts` לפי החלטת הבעלים ואיש ה-SEO שלהם.

## שלב ב׳ / תוספות עתידיות (Post-Launch & Add-ons)
- `Grow Light API + Webhooks (ApproveTransaction)` + הנפקה אוטומטית של כרטיס ה-VIP למייל דרך `Resend`.
- כלי "סל חיסכון אישי" אינטראקטיבי במוצ׳יקארד.
- מודול ניהול "שותפים, באנרים וחסויות" דינמי ב-`/admin` (כולל הזרקה עונתית לסעיפים).
- אינדקס קבוצות וואטסאפ מסונן לפי מדינה ונושא (לאחר קבלת קישורי הקבוצות האמיתיים מהבעלים).
- מפת יבשת SVG אינטראקטיבית.
- פיצול עמודי השוואה ייעודיים ל-SEO (`/insurance`, `/esim`, `/max`) במידה ונתוני `GSC` יצדיקו זאת.
