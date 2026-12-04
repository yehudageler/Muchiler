# תוכנית אב ומעקב התקדמות — פרויקט מוצ׳ילר (`Muchiler`)

מסמך זה נשמר קבוע בתיקיית הפרויקט כך שכל צ׳אט עתידי יוכל לראות בדיוק מה הושלם ומה השלב הבא.

## שלב נוכחי: POC v4 מלוטש (Stage 1–4.14 הושלמו)
- [x] מחקר עומק וסריקה חיה של `muchiler.co.il` (זיהוי `Joomla 1.5` + `PHP 5.3.29`, צבעי מותג, סליקת `Grow`, תמונת `CardSample.jpg`, ודליית תוכן אמיתי מ-4 מדינות).
- [x] אפיון מלא של כל ההחלטות העיצוביות והארכיטקטוניות.
- [x] הקמת שלד `Next.js (App Router)` + `TypeScript` + `Tailwind` + שכבת הנתונים (`src/types/muchiler.ts`, `src/data/`, `src/lib/data/index.ts`) תואמת `Supabase`.
- [x] **Stage 1 — UX, ניווט ו-SEO:**
  - [x] שלד ניווט מובייל ודסקטופ נקי (`SiteHeader` עם 5 תפריטים נפתחים בדסקטופ ולוגו+חיפוש בלבד במובייל, `BottomNav` בן 4 טאבים עם הסתרה אוטומטית בגלילה, `MobileMenuDrawer` נגיש, ופוטר 5 עמודות).
  - [x] דף בית בן 5 פסים מבניים ברורים (`src/app/page.tsx`), רשימת 6 שותפים מחולקת ללא כרטיסיות מיותרות, ומחשבון מט״ח קומפקטי עם משיכת שערי מטבע יומיים חיים (`src/lib/rates.ts`) + fallback בטוח.
  - [x] הפיכת מדריך פרו (`/countries/peru`) למאמר מערכתי פתוח ורציף (0 אקורדיונים) עם סרגל עוגנים דביק וממרכז אוטומטית, ויישור עמוד הכלים (`/tools`) לעוגנים `#before-flight`, `#on-the-road`, `#community`.
  - [x] עמודי SEO סטטיים ייעודיים למוצ׳יקארד לפי מדינה (`/muchicard/[country]`), פירורי לחם, JSON-LD, הפניות קבועות מ-`/muchicard-sa/:country.html` ו-`/muchicard-ca/:country.html` ישירות ל-`/muchicard/:country`, ועדכון `sitemap.xml`.
- [x] **Stage 2 — זהות ויזואלית, צילום אמיתי ושפת מותג נעולה (`docs/DESIGN_SYSTEM.md`):**
  - [x] שילוב לוגו מוצ׳ילר המקורי השקוף (`public/images/muchiler-logo.png`) בהדר ובפוטר ו-7 צילומי טבע ויעדים אמיתיים באיכות גבוהה (`hero-andes.jpg`, `country-peru/brazil/argentina/colombia/mexico/nicaragua.jpg`).
  - [x] נעילת מערכת עיצוב אחידה ונקייה (הסרת בורר הערכות; קנבס לבן `#ffffff` + אבן חמה `#f6f5f2` + כחול מוצ׳ילר `#0e5a8a` + ירוק אנדים `#1b5e3f` + כחול כהה וזהב למוצ׳יקארד `#0e2436` / `#e8bc4a`) וטיפוגרפיית `Rubik` + `Heebo`.
  - [x] עיצוב מחדש בסגנון נקי ללא מסגרות עמוסות וללא אימוג׳ים על תמונות בדף הבית, `/countries`, `/countries/[slug]`, `/muchicard/[country]` ו-`/tools`.
- [x] **Stage 3 — קראפט עיצובי, הפרדה ויזואלית, RTL, צילום ו-Motion:**
  - [x] **תיקון `.scroll-fade-end` ב-RTL, `<Bdi>` ורצפת `12px`:** ביטול טשטוש בצד `inline-start`, בידוד מלא של מספרי `+` ומחירים, העלאת תוויות עבריות לרצפת `text-xs`, ויישור כלל פרימיטיבי `ui/*` ל-`rounded-lg`/`rounded-xl` וטוקנים סמנטיים (כולל מחיקת קוד מת).
  - [x] **שדרוג דף הבית `/` ו-3 צילומי Pexels חדשים:** החלפת תמונות ברזיל, ניקרגואה ומקסיקו בצילומים שמשיים וחדים; איחוד מנוע החיפוש ב-Hero עם `QuickSearchIndex`; פס קיצורים וסמכות מאוזן; תצוגת מיני-כרטיס VIP בבאנר מוצ׳יקארד; ושדרוג `CurrencyCalculator` (סגנון Wise) ו-`CouponCopyButton`.
  - [x] **עיצוב מחדש של `/tools`:** פסי רוחב מלא (`full-bleed`) מתחלפים, כרטיסי Highlight לכלי הדגל, שורות אווריריות עם CTA מותאם, איחוד שערי מט״ח חיים (`getLiveCurrencyRates`), ופס קהילה מובחן.
  - [x] **אינדקס `/countries` (27 יעדים) ומדריך `/countries/peru`:** השלמת כל 27 יעדי היבשת וביטול גריד היתומים עם סינון אזורי חי; סטריפ עובדות אטומי 4 עמודות, מספור פרקים `01`–`06`, פס התקדמות קריאה `2px`, ופריסת 2 עמודות בדסקטופ עם סיידבר דביק.
  - [x] **אינדקס `/muchicard` ואשף ההצטרפות:** סרגל סינון קומפקטי ודביק בסגנון Airbnb (כרטיס ראשון מעל הקיפול במובייל), באנר צילום ל-`/muchicard/[country]`, קיבוץ הטבות לפי עיר, מעברי `layout` חיים, ואשף הצטרפות נקי ללא קופי מפתחים.
  - [x] **שדרוג `/admin` וניקוי `404`:** מיגרציה מלאה של `/admin` ל-`DESIGN_SYSTEM.md`, הוספת KPI Strip בן 4 מדדים חיים, כפתור איפוס הדגמה, סרגל טאבים זורם (`layoutId`), תיקון קישור קנוני `/muchicard/brazil`, כרטיס פרוטוקול שימור SEO (`Hub & Spoke` + `GSC 1-ל-1`), ועמוד `404` נקי למטיילים ללא ז׳רגון טכני.
  - [x] **קישוריות פנימית ל-SEO ("היעד הבא במסלול"):** תוספת קישורי מדינות סמוכות בתחתית כל 27 עמודי `/countries/[slug]` לחיזוק הניווט וזרימת סמכות הדומיין.
  - [x] **שכבת Motion מרוסנת (`motion/react`):** `<MotionProvider reducedMotion="user">`, אינדיקטורי `layoutId` (`SPRING_SNAPPY`), החלקת מגירת מובייל, פס קריאה (`transformOrigin: "right center"`), וחשיפות גלילה עדינות (`FadeInSection`).
- [x] **Stage 3.6 — פוליש טרום-פגישה, תנאי מימוש וחוקי ברזל:**
  - [x] **שדרוג אינדקס `MuchiCard` (`MuchicardExplorer` + `muchicard.ts`):** ציון שפת וואטסאפ מפורש על כל כרטיסייה (`עברית`/`אנגלית`/`ספרדית`), הבלטת כותרת אזהרת `critical` ישירות על הפס האדום במדינה ספציפית, פס תנאי מימוש קומפקטי (`Booking`/`Airbnb`/`Hostelworld`/`Entrada`, סילבסטר וקרנבל) מסונכרן עם `FAQ` ו-`FAQ_JSON_LD`, והערת החרגת קרנבל ב`br-4`.
  - [x] **דיוק מיקרו-קופי והיכרות שטח:** עדכון הנחיית הסלפי (`ללא כובע וללא משקפיים`) והבהרת `עד 2 ימי עסקים` באשף ההצטרפות (`MuchicardSignupModal`), והוספת טיפ `CPF` לשליף של ברזיל (`countries.ts`).
  - [x] **חוקי ברזל וערכת פגישה:** הוספת סעיף `Rules to Never Break` ב-`docs/DESIGN_SYSTEM.md` והכנת מסמך פגישה תמציתי ב-`docs/MEETING_PLAYBOOK.md`.
- [x] **Stage 4 — ביקורת Design/UX/RTL/Performance מקיפה (`demolab` + `product-design-studio`):**
  - [x] **תיקוני ליבה ובאגים (Wave 1):** פתיחת בנד 1 ב-`/tools` (`opacity: 1` מיידי ו-`amount: "some"`), תיקון Hover/Click ב-`SiteHeader` (קישור ישיר לצד פתיחת תפריט), ביטול חיתוכי טקסט (`...g/Airbnb`, `Circuits`, placeholder בחיפוש, פס מטבעות), תווית אזהרות דינמית (`הסתר אזהרות`), `.select-clean` למניעת כפילות חץ ב-`<select>`, השלמת `MC-2026-4812` תחת `MEMBER ID` בכרטיס ה-VIP, ואיחוד `<Bdi>₪149</Bdi>` / `₪60`.
  - [x] **שדרוג Hero, היררכיה ומובייל (Wave 2):** משיכת ההירו בדף הבית ל-`y=0` מאחורי הדר זכוכית בהיר עם קומפוזיציה ממורכזת ו-scrim מחוזק, כיווץ אוטומטי של שורת צ׳יפי המדינות ב-`/muchicard` בגלילה מטה במובייל, העלאת כפתורי CTA וניווט ל-`14px` ומשטחי לחיצה `44px` (`w-full sm:w-auto`), והסרת eyebrows קישוטיים ו-Card-in-Card.
  - [x] **ליטוש טכני, `next/image` ו-`/admin` (Wave 3):** מעבר ל-`next/image` (WebP/AVIF + `priority` על hero LCP), החלפת `transition-all` ו-2 ערכי hex בטוקנים (`vip-surface-mid/deep`), הסרת `font-mono` מ-`CouponCopyButton`, והשלמת תצוגת סלפי וטופס דיס-המלצה ב-`/admin`.
- [x] **Stage 4.5 — פוליש טרום-פגישה, דיוק משפכים, רגולציה ישראלית ופישוט תצוגה:**
  - [x] דיוק משפכי השותפים (`Max מוצ׳ילר` עם `0 ₪` דמי כרטיס, אי-תלות במוצ׳יקארד וחיוב מיידי; ביטוח `Safe4You` עם אזהרת 180 ימי קופ״ח וסוכן אישי; פירוט הנחות `eSIM` ו-`MAGNUS`; ומיקרו-קופי `FlyOut` ו-`MuchiBus`).
  - [x] הצגת `עודכן: נובמבר 2026` (`lastUpdated`) בדפי המדינות ושורת אמון (`עסקים לא יכולים לשלם כדי להיכנס`) בראש מוצ׳יקארד.
  - [x] רגולציה ישראלית: קישור `דלג לתוכן המרכזי` (`Skip-to-Content`), עמודי `/accessibility` (ת״י 5568) ו-`/privacy` (תיקון 13), שדרוג יידוע תיקון 13 ב-`MuchicardSignupModal` לרצפת `12px`, ועדכון `sitemap.ts`.
  - [x] פישוט תצוגה לקראת פגישה: הסרת קישורי `תצוגת ניהול` (`/admin`) מהפוטר וממגירת המובייל (שמירת `/admin` זמין ישירות), הסרת גריד 6 קישורי הוואטסאפ הכפולים ב-`/tools` (השארת באנר הערוץ הרשמי), וניקוי ניסוחי "הדגמה" באשף ההצטרפות.
  - [x] עדכון `docs/MEETING_PLAYBOOK.md` ב-5 גישות הקריאה, שאלות חוזי באנרים/עונתיות, תוספות `Add-ons` ו-4 סעיפי ההגנה החוזיים.
- [x] **Stage 4.6 — סבב תיקוני QA ואימות דפדפן (דסקטופ + מובייל `390px`):**
  - [x] **מדריך פרו (`/countries/peru`):** רקע כהה קריא למיכל ה-Hero (`bg-vip-surface`) ואימות טעינת תמונת `country-peru.jpg`; תיקון סיבת השורש של ה-Sticky TOC בדסקטופ (הסרת `lg:items-start` שכיווץ את גובה ה-`<aside>`, הוספת `max-h` ו-`scroll-mt-36 lg:scroll-mt-28`, וניקוי `layoutId` + הוספת `pe-6` בסרגל המובייל).
  - [x] **אינדקס מדינות (`/countries`) ומוצ׳יקארד (`/muchicard`):** תיקון RTL מלא בכפתורי הסינון (`flex-wrap`, ביטול מסכת `.scroll-fade-end` ו-`layoutId` החותכת) והסתרת כפתור ה-`X` המובנה של הדפדפן ב-`input[type="search"]`.
  - [x] **מחשבון מט״ח (`/`) וקופונים (`/` + `/tools`):** הסרת `AnimatePresence mode="wait"` לעדכון תוצאה סינכרוני מיידי ב-`BRL`/`USD`/`PEN`, והוספת `execCommand` fallback + חיווי `"הועתק ✓"` ל-2 שניות ב-`CouponCopyButton`.
- [x] **Stage 4.7 — תשתית ISR ו-Caching למוכנות Supabase:**
  - [x] הגדרת `export const revalidate = 3600` בכל 6 עמודי התוכן (`/`, `/countries`, `/countries/[slug]`, `/muchicard`, `/muchicard/[country]`, `/tools`) לצד `generateStaticParams` קיים.
  - [x] עטיפת פונקציות השליפה ב-`src/lib/data/index.ts` ב-`unstable_cache` עם תגיות מרכזיות ב-`src/lib/cache.ts` (`countries`, `country-[slug]`, `muchicard`, `muchicard-[slug]`, `tools`, `updates`, `rates`, `search-index`).
  - [x] פונקציית `revalidateContent({ paths, tags, immediate })` ונקודת קצה מוגנת `POST /api/revalidate` (מאומתת עם `REVALIDATE_SECRET` + `timingSafeEqual`) לרענון מיידי מפאנל הניהול או מ-Supabase Webhooks.
- [x] **Stage 4.8 — תשתית הפניות 301 מרכזית (`src/proxy.ts` + `redirects.json`):**
  - [x] יצירת `src/data/redirects.json` כמפה שטוחה של נתיבים היסטוריים (מדינות, מוצ׳יקארד, ביטוח, Max, טכנולוגיה ומוצ׳יבוס) ללא כפילויות וללא סלאש סוגר.
  - [x] הטמעת `src/proxy.ts` (תואם Next.js 16) עם נרמול נתיבים, חיפוש O(1), תבניות דינמיות מ-Joomla (`/muchicard-sa/:country.html`, `/muchicard-ca/:country.html`, `/extra/:slug.html`, `/brazil/carnival/*`, `/peru/*`, `/general/*`), שמירת פרמטרי query, החזרת `301` ישיר, ו-`matcher` המדלג על API ונכסים סטטיים; הסרת `redirects()` מ-`next.config.ts`.
- [x] **Stage 4.9 — נעילת `noindex` מותנית בסביבה (`ALLOW_INDEXING`):**
  - [x] הגנה משולשת מפני אינדוקס סביבות POC/Staging: `<meta name="robots" content="noindex, nofollow">` + `googlebot` ב-`src/app/layout.tsx`, כותרת HTTP `X-Robots-Tag: noindex, nofollow` ב-`src/proxy.ts`, ו-`Disallow: /` ב-`src/app/robots.ts` (נפתח אוטומטית רק כשמוגדר `ALLOW_INDEXING=true` בפרודקשן).
- [x] **Stage 4.10 — אופטימיזציית תמונות (`WebP` + `AVIF`):**
  - [x] המרה ודחיסה של כל 8 קבצי המקור ב-`public/images/` לפורמט `WebP` (רוחב `1600px` ל-Hero ו-`1400px` לתמונות מדינות, ודחיסת הלוגו `muchiler-logo.webp` עם שקיפות) — צמצום משקל המקור הכולל מ-~`2.86MB` ל-~`1.39MB` (`51.4%` חיסכון).
  - [x] הגדרת `images: { formats: ["image/avif", "image/webp"], qualities: [75, 78] }` ב-`next.config.ts`, ודיוק `quality={78}` על תמונות Hero ו-`quality={75}` על כרטיסיות משניות.
- [x] **Stage 4.11 — אופטימיזציות PageSpeed Insights (מובייל 90+):**
  - [x] **LCP Request Discovery:** הוספת `fetchPriority="high"` לתמונות ה-Hero ב-Server Components (`/`, `/countries/[slug]` כולל `/countries/peru`) והסרת `FadeInSection` (`opacity: 0`) מ-Band 2 בדף הבית.
  - [x] **Reduce Unused JS & Forced Reflow:** מעבר של `MotionProvider` ל-`<LazyMotion features={domAnimation} strict>`, המרת כל קומפוננטות הקליינט ל-`m.*` (`motion/react-m`), הסרת `layoutId`/`layout` (`BottomNav`, `PeruGuideInteractive`, `AdminDashboardClient`, `MuchicardExplorer`), ודילוג על `getBoundingClientRect`/`scrollTo` בהרצה הראשונה של `PeruGuideInteractive`.
  - [x] **Explicit Width/Height:** הוספת `width` ו-`height` מפורשים לכל תגיות `<img>` (לוגואים `507×251` ב-Header/Footer/MobileMenuDrawer ותמונות סלפי ב-`MuchicardSignupModal`).
- [x] **Stage 4.12 — שדרוג מודל ההצטרפות למוצ׳יקארד (`MuchicardSignupModal` + `NativeDialog`):**
  - [x] שדרוג `NativeDialog` לתמיכה בסרגל התקדמות ו-Footer דביקים (`max-h-[90dvh]` + גלילה פנימית בלבד במובייל `390px`).
  - [x] זרימה תואמת 100% לתהליך הסליקה מול `Grow` בשלב א׳: שלב 1 (פרטים, סלפי מעוגל, צ׳קבוקס תיקון 13 לא מסומן מראש, אופציונלי ביטוח), שלב 2 (סיכום `₪149`, תגי תשלום נתמכים, הצהרת אבטחה ללא שמירת אשראי וכפתור מעבר ל-`Grow`), ושלב 3 (`הבקשה התקבלה! הכרטיס בדרך אליך`, עד 2 ימי עסקים, ותצוגה מקדימה של כרטיס ה-VIP).
- [x] **Stage 4.13 — תיקוני P0 טרום-פגישה (SSR מלא במוצ׳יקארד, ניקוי דומיין SEO ואיחוד הפניית 301):**
  - [x] **SSR/ISR מלא ב-`/muchicard` וב-`/muchicard/[country]`:** בידוד `useSearchParams()` לתוך `MuchicardSearchParamsSync` עטוף ב-`<Suspense fallback={null}>` בתוך `MuchicardExplorer.tsx`, הסרת ה-`<Suspense>` החיצוני מדפי האב והוספת `initial={false}` ל-`AnimatePresence` — כך שהשרת מחזיר 100% HTML מלא עם `<h1>`, אזהרות, FAQ וכל כרטיסיות העסקים ב-`opacity: 1`.
  - [x] **מרכוז `SITE_URL` (`src/lib/site.ts`):** הסרת כל 6 המופעים של `muchiler-poc.vercel.app` ושימוש ב-`NEXT_PUBLIC_SITE_URL` -> `VERCEL_PROJECT_PRODUCTION_URL` -> `https://muchiler.vercel.app` עבור `metadataBase`, `canonical`, `og:image`, `JSON-LD`, `sitemap.xml` ו-`robots.txt`.
  - [x] **איחוד הפניית 301 להצטרפות:** עדכון `/muchicard-signup.html` ב-`src/data/redirects.json` ל-`/muchicard?join=1` לצד שמירת תמיכה אחורית ב-`signup=1` בקוד.
  - [x] **הטמעת `scripts/audit-site.mjs` ותיקוני ביקורת SEO/SSR:** הוספת סקריפט ביקורת אוטומטי (`audit:seo` / `audit:local` עם `--expected-host` וזיהוי `next/image fill`), הסרת כפילות `"| מוצ׳ילר"` מ-`<title>` ב-`/tools`, `/accessibility` ו-`/privacy`, ומניעת רינדור `QuickSearchModal` ב-SSR כשהמודאל סגור (`0` שגיאות ו-`0` אזהרות בכל 9 הנתיבים ו-22 ההפניות).
- [x] **Stage 4.14 — סבב ליטוש P2 ויישור מסמכי הפרויקט:** הפרדת תגית `/admin` מה-`<h1>` ב-`/admin`, החלפת כותרות עמודות הפוטר ל-`<p>` לתקינות היררכיית ת״י 5568, איחוד אותיות יחס (`ל`/`ב`/`מ`) לפני שם מדינה ב-`/countries/[slug]`, חיווי ברור ל-3 הקישורים החיצוניים לאתר הקיים ב-`/tools`, חיזוק זיהוי `data-nimg="fill"` ב-`audit-site.mjs`, יישור מלא של `AGENTS.md`, `docs/DESIGN_SYSTEM.md`, `docs/MEETING_PLAYBOOK.md` ו-`README.md`, ואימות `audit:seo` חי מול `https://muchiler.vercel.app` (`0` שגיאות ו-`0` אזהרות).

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

## שלב ב׳ / תוספות עתידיות (Post-Launch & Add-ons)
- `Grow Light API + Webhooks (ApproveTransaction)` + הנפקה אוטומטית של כרטיס ה-VIP למייל דרך `Resend`.
- כלי "סל חיסכון אישי" אינטראקטיבי במוצ׳יקארד.
- מודול ניהול "שותפים, באנרים וחסויות" דינמי ב-`/admin` (כולל הזרקה עונתית לסעיפים).
- אינדקס קבוצות וואטסאפ מסונן לפי מדינה ונושא (לאחר קבלת קישורי הקבוצות האמיתיים מהבעלים).
- מפת יבשת SVG אינטראקטיבית.
- פיצול עמודי השוואה ייעודיים ל-SEO (`/insurance`, `/esim`, `/max`) במידה ונתוני `GSC` יצדיקו זאת.
