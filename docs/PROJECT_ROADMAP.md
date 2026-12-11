# תוכנית אב ומעקב התקדמות — פרויקט מוצ׳ילר (`Muchiler`)

מסמך זה נשמר קבוע בתיקיית הפרויקט כך שכל צ׳אט עתידי יוכל לראות בדיוק מה הושלם ומה השלב הבא.

## שלב נוכחי: Stage 3 הושלם במלואו (3A + 3B + 3C) — שפת Stitch הרוחבית ו-6 רכיבי הלגו (POC v4.4)
- [x] **שלב 3A — עיצוב מחדש לפי Google Stitch ("שיטת וויקס", Stage 5.1):**
  - עדכון טוקנים ב-`src/app/globals.css` וב-`docs/DESIGN_SYSTEM.md` (`--surface: #eaf2f8`, `--border-card: #d2e0ec`, `--heading: #0e2436`, גבולות רכים, והרחבת משקלי `Rubik`/`Heebo` ב-`layout.tsx`).
  - חילוץ **6 רכיבי UI נעולים** ב-`src/components/ui/` (`PageHeader`, `SectionBand` + `SectionHeading`, `InfoCard` + `BusinessBenefitCard`, `PhotoCard`, `ActionBanner`, `BusinessDetailSheet` + `CountryFlag`).
  - שדרוג הניווט והפוטר הגלובליים (`SiteHeader`, `BottomNav`, `MobileMenuDrawer`, והפרדת `SiteFooter` לנייבי `#0e2436` ב-4 עמודות RTL).
  - פיצול `MuchicardExplorer.tsx` ויישום מלא של `/muchicard` (`MuchicardHubClient`) ו-`/muchicard/[country]` (`MuchicardCountryClient`) + `BusinessDetailSheet` גמיש במובייל ובדסקטופ.
- [x] **שלב 3B — מדריכי מדינות (`/countries/[slug]`, Stage 5.2):**
  - הטמעת `PageHeader` (`country-guide` — Hero נקי + שליף מהיר בירוק אנדים רך מתחת לתמונה במובייל ובצד שמאל בדסקטופ + Hero טיפוגרפי ליעדים משלימים) לכל 27 המדינות.
  - שדרוג `PeruGuideInteractive.tsx` עם פס טאבים דביק בעל קו תחתון כחול + מד התקדמות קריאה, טקסט עריכתי פתוח על `#ffffff`, המרת בלוקי הקריאה הפנימיים ל-`InfoCard` אחיד (ללא פסי צד עבים), וסרגל צד דסקטופ עם `ActionBanner` וואטסאפ ומוצ׳יקארד.
  - הוספת בנד `"חשוב לדעת לפני שיוצאים"` (`#eaf2f8`) עם אזהרות השטח והכספומטים של כל מדינה ב-`InfoCard` 3 רמות, ושדרוג `NextRouteSection` עם `<CountryFlag>` ו-`ChevronLeft`.
- [x] **שלב 3C — פריסה רוחבית לכל שאר האתר (`/` | `/countries` | `/tools` | `/community`, Stage 5.3):**
  - דף הבית (`/`): משטחי `#eaf2f8` לעדכונים ולשירותים, תגיות וחיצי `ChevronLeft`, ומיצג מוצ׳יקארד VIP עם סימן מים מצפן ותצוגת כרטיס VIP דיגיטלי בעברית בדסקטופ.
  - אינדקס המדינות (`/countries`): כותרת קומפקטית בשורה אחת, סרגל דביק עם טאבים בעלי קו תחתון כחול (`הכל`, `דרום אמריקה`, `מרכז אמריקה`) וחיפוש יחיד שאינו כפול להדר, כרטיס פרו גלוי במלואו מעל הקפל במובייל, גריד תמונות ב-2 עמודות ליעדים המרכזיים, ובנד `#eaf2f8` של כרטיסי דגל ב-2 עמודות ל-21 היעדים הנוספים.
  - שירותים לדרך (`/tools`): פס טאבים דביק עם קו תחתון כחול, ותיקון קצב הבנדים (`slate` ↔ `white` ↔ `slate`) כולל שורות Booking ו-Entrada מחולקות על לבן.
  - קהילה ומדריכים (`/community`): פס טאבים דביק עם קו תחתון, `ActionBanner` וואטסאפ + `<CountryFlag>` בקישורי המדינות, מבזקים על `#eaf2f8`, מדריכים ב-`PhotoCard`, ואזהרות/דיס-המלצות ב-`InfoCard` 3 רמות.

## היסטוריית שלבים שהושלמו (POC v4.1: Stage 1–4.20)
- [x] **שדרוג ואיחוד שפה עיצובית רוחבית (Stage 4.20):** החלפת הבז׳ הישן למשטח תכלת-אפור נקי (`--surface` / `--muted: #f4f7fa`, `--surface-chip: #eef2f6`, `--border-card: #dfe5ec` ו-`shadow-card`) בכל האתר; אחידות כותרות לבנות בעמודי תוכן (`bg-background`) ו-VIP כהה ל-`/muchicard` ולפוטר הגלובלי; פוטר כהה (`bg-vip-surface`) עם פלטת לוגו נקייה; באנר וואטסאפ מלא (`bg-nature`), אנטומיית כרטיסיית גג מובנית + תיקון Bidi ל-`#warnings`, וכרטיסיות צילום ללא מסגרת ל-`#guides` ב-`/community`; פריסת שפת הכרטיסיות והמשטח התכלת ל-`/muchicard`, `/muchicard/[country]`, `/tools`, דף הבית ו-`/countries`.
- [x] **מפת מסלולים אינטראקטיבית לפרו (Stage 4.19):** הוספת רכיב מפת SVG וקטורית משלנו (`PeruRouteMap` + `src/data/peru-map.ts` וטיפוסים גנריים ב-`CountryMapData`) בראש פרק 02 בעמוד `/countries/peru`, עם סינון לפי 3 מסלולים (`המסלול המרכזי`, `צפון פרו`, `האמזונס`), תצוגת תקציר עיר וקפיצה + פתיחה אוטומטית של סעיף היעד במדריך.
- [x] שלבי **Stage 1–4.15** הושלמו במלואם (כולל איחוד ניווט 4 עמודי תווך ב-`src/data/navigation.ts`, עמוד `/community` עצמאי, מיקוד `/tools`, דף בית מהודק עם פס עדכונים קומפקטי ו-4 שותפי דגל לצד מחשבון המט״ח, סרגל תחתון בן 4 טאבים ישירים, מגירת המבורגר בהדר, תשתית ISR ו-301, וביקורת SEO/SSR עם `0` שגיאות). פירוט היסטורי מלא שמור ב-`docs/CHANGELOG.md`.
- [x] **סבב ליטוש UX/UI ותוכן (Stage 4.16):** העברת האזהרות והדיס-המלצות ממוצ׳יקארד לסקציית `#warnings` רגועה ב-`/community` (כולל ניווט ואינדקס חיפוש), איחוד הדר מוצ׳יקארד לרקע `bg-vip-surface` אחיד ללא תמונות רקע, דיוק גלילת `"איך זה עובד?"` מתחת לסרגלים הדביקים (תיקון שכבת CSS של `:target`), איחוד שאלות ה-FAQ וה-`FAQPage` JSON-LD למקור אמת אחד, ואחידות כפתורי `"הצטרפות למוצ׳יקארד"` (והסתרת הכפתור ב-`SiteHeader` בתוך `/muchicard`).
- [x] **סבב ליטוש היררכיה וטיפוגרפיה (Stage 4.17):** דיאטת תגיות רוחבית (שמירת pills להנחות ממשיות, `24/7` והתראות חירום/קריטיות בלבד), באנר טיפוגרפי נקי בצבע `bg-vip-surface` ל-21 המדינות ללא תמונה ייעודית, הסרת פירורי הלחם מעמודי `/muchicard` (למניעת קפיצת כותרת בסינון מדינה), כפתור ראשי אחד לכל אזור + קישורי טקסט משניים, קווי הפרדה אנכיים לרצועת העדכונים בדסקטופ, תיקון אנימציית ההרמה בתיבת החיפוש (`transition-[translate,box-shadow]`), והעלאת תיאורי כרטיסים למינימום `14px` (`text-sm`).
- [x] **הטמעת לוגואי שותפים וליטוש מגזיני (Stage 4.18):** שמירת לוגואי השותפים (`PassportCard`, `Max`, `Airalo`, `Booking.com`) ב-`public/logos/` עם רכיב `PartnerBrandMark` מאוזן אופטית ללא מסגרות מרובעות ואייקוני קו-דק לשירותים המשלימים; הסתרה וחשיפה חלקה של חיפוש ה-Header בדף הבית לפי נראות חיפוש ה-Hero (`IntersectionObserver`) והגדלת לוגו `MUCHILER` בהדר; עידון מגזיני של כרטיסיות הדגל ב-`/tools` (ללא רשימות `✓`, ללא `border-t` כבד וללא תיבה ירוקה בולטת ברופא `24/7`); וניקוי רוחבי של אייקון `ExternalLink` לטובת חצי `←` נקיים.

## השלבים הבאים (אחרי הפגישה עם בעלי מוצ׳ילר)
1. **תשתית Vercel (POC חי + מעבר ל-Pro בפרודקשן):**
   - [x] ה-POC כבר חי ופתוח ציבורית ב-[https://muchiler.vercel.app](https://muchiler.vercel.app) להצגה בנייד ובדסקטופ בפגישה.
   - [ ] מעבר לתוכנית **Vercel Pro** עם העלייה לפרודקשן (תוכנית Hobby של Vercel אינה מותרת לשימוש מסחרי).
2. **הקמת Supabase Production + תשתית Payload CMS v3 (לאחר חתימת חוזה):** הקמת `Supabase Pro` (`PostgreSQL` עם חיבור Pooler ומיגרציות `pnpm payload migrate` ללא `push: true`), סגירת חשיפת `PostgREST` / אכיפת `RLS` מלאה, הקמת דלי ציבורי `media` (עם CDN ישיר + אישור דומיין ב-`images.remotePatterns`) ודלי פרטי `private-selfies` דרך `@payloadcms/storage-s3`, וחיבור `src/lib/data/index.ts` אל Payload Local API עם `ISR` ו-`CACHE_TAGS`. פירוט מלא ב-[`docs/CMS_ARCHITECTURE.md`](./CMS_ARCHITECTURE.md).
3. **סקריפט הסבת תוכן אוטומטי מ-Joomla / K2 (ללא הזיות AI):** ניקוי HTML ישן ושמירת הטקסט המקורי כ-Source of Truth ב-Supabase עבור כל 27 המדינות ומאות המאמרים + פירוק 800+ עסקי מוצ׳יקארד לטבלה מובנית (כולל קטגוריית `מסעדות` ושדה `legacyId` ייחודי למיגרציה אידמפוטנטית). אם עורכים/מארגנים טקסטים — עבודה במצב `Fact-Lock` (בדיקה אוטומטית שכל מספר/טלפון/מחיר/שם עסק קיים במקור) + תצוגת `Diff` לאישור אנושי.
4. **הרשמת `MuchiCard` ופאנל ניהול `Payload CMS v3` ב-`/admin`:** טופס מובייל (`MuchicardSignupModal`) -> Server Action מאובטח לשמירת הרשמה ב-`muchicard-applications` והעלאת סלפי ל-`private-selfies` (עם מחיקה אוטומטית לפי תיקון 13) -> מעבר ללינק התשלום הקיים של `Grow` (`pay.grow.link/...`). במקביל, התקנת `Payload CMS v3` (`src/app/(payload)/` ומסלול API ב-`/api/cms` לצד העברת האתר הציבורי ל-`src/app/(frontend)/`, החרגה ב-`src/proxy.ts`, עברית RTL רשמית, עורך `Lexical` עם בלוקים מותאמים של מוצ׳ילר, הרשאות `admin`/`editor`, ו-`afterChange` hooks שקוראים ל-`revalidateContent()` ב-`src/lib/cache.ts`). פירוט מלא ב-[`docs/CMS_ARCHITECTURE.md`](./CMS_ARCHITECTURE.md).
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
