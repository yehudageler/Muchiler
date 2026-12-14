# ארכיטקטורת פאנל ניהול (CMS) — מוצ׳ילר (`muchiler.co.il`)

> **סטטוס:** מסמך תכנון לשלב הפרודקשן בלבד (לא מותקן עדיין ב-POC; לא מתקינים חבילות Payload לפני חתימת חוזה).
> **מטרה:** החלטה ארכיטקטונית מוסכמת ומוקשחת טכנית למבנה מערכת ניהול התוכן כדי למנוע בניית פאנל מאפס ולשמש נקודת פתיחה מדויקת ל-Antigravity ברגע שמתחילים פרודקשן.

## 1. ההחלטה הארכיטקטונית

- **בחירה:** `Payload CMS v3` (`v3.94.2+`, תואם רשמית ל-`Next.js 16.5.0` (`>=16.4.5 <17`), ל-`React 19.3.1` (`^19.3.1`) ול-`Node.js 22.23.5+` או `24.22.3+`) שמותקן ישירות בתוך פרויקט ה-`Next.js` הקיים ומחובר למסד הנתונים `Supabase PostgreSQL` (`@payloadcms/db-postgres` עם `blocksAsJSON: true`) ולאחסון `Supabase Storage` דרך `@payloadcms/storage-s3` (`forcePathStyle: true`).
- **תוספים רשמיים להתקנה (בשלב א׳ בפרודקשן בלבד):** `@payloadcms/storage-s3` (חובה — חיבור למדיה וסלפי ב-Supabase Storage), `@payloadcms/plugin-seo` (מומלץ — שדות כותרת, תיאור ותמונת שיתוף לגוגל/וואטסאפ במדריכים ובתתי-מאמרים), וכלי ייצוא/ייבוא `CSV` לעסקי מוצ׳יקארד במידה והצוות יבקש זאת בפגישה.
- **למה לא פאנל בבנייה עצמית (`Supabase Auth + Tiptap`):** אתר עם 27 מדריכי מדינות, תתי-מאמרים, 800+ עסקי מוצ׳יקארד, עורך טקסט עשיר ב-RTL, ספריית מדיה, טיוטות והרשאות דורש שבועות של פיתוח ותחזוקה מיותרת. Payload מספק את כל אלו מהקופסה.
- **למה Payload ולא Sanity:**
  - יושב בתוך אותו פרויקט `Next.js` ואותו `Vercel` deploy (אפס שירותי SaaS חיצוניים נוספים וללא עלות חודשית פר-עורך).
  - תמיכה מובנית ורשמית בעברית וכיוון RTL בממשק הניהול (`@payloadcms/translations/languages/he`), עם מיתוג בהיר של מוצ׳ילר (`theme: 'light'`, פונטים `Rubik`/`Heebo`, צבעי `#0e5a8a` ו-`#f6f5f2`).
  - מסד נתונים אחד ב-`Supabase Pro` גם לתוכן הציבורי וגם לנתוני ההרשמות הפרטיים של מוצ׳יקארד (תאימות לתיקון 13 באחסון ובבקרת גישה).
  - קונפיגורציה מלאה בקובצי `TypeScript` שנוחה מאוד לעבודה ולבדיקות אוטומטיות.
- **מגבלות ודגשים ידועים מראש (Trade-offs):**
  - **ליטוש RTL משלים ובאג רוחב ב-Lexical (`#19710`):** תרגום העברית הרשמי הופך את הממשק ל-RTL, אך ב-`Payload v3.94` קיים באג שבו תפריטים נסתרים בעורך `Lexical` מוזזים ל-`-10000px` ומותחים את עמוד הניהול ב-RTL ל-~11,000px (מסך לבן במובייל). חובה להוסיף ב-`src/app/(payload)/custom.scss` את השורה `html[dir='rtl'] .rich-text-lexical { overflow-x: clip; }` (יחד עם התאמות לשדות LTR טכניים כמו `slug`, `fullNameEn`, `href`, `whatsappPhone`). בנוסף, **לא** משתמשים ב-`convertLexicalToHTML` (משבשת יישור RTL, `#17784`) אלא מרנדרים את תוכן `Lexical` בקומפוננטות React בתוך עטיפת `dir="rtl"` עם מחלקות לוגיות (`text-start`, `text-end`).
  - **ביצועי DB ומגבלת 250MB ב-Vercel Serverless:** מגדירים `blocksAsJSON: true` ב-`@payloadcms/db-postgres` מהיום הראשון (לפני המיגרציה הראשונה) כדי למנוע שאילתות Join כבדות וצריכת זיכרון גבוהה במדריכים ארוכים עתירי בלוקים. בנוסף, מחריגים את צילומי המיגרציות (`src/migrations/*.json`) מאריזת ה-Functions באמצעות `outputFileTracingExcludes` ב-`next.config.ts` (או ניקוי שלהם ב-prebuild לאחר ריצת `payload migrate`) כדי שלא לנפח את ה-Serverless Functions מעל 250MB.
  - **זמן עלייה קר (Cold Start) ב-`/admin`:** האתר הציבורי מוגש מ-`ISR` + `unstable_cache` ואינו מושפע; פתיחת `/admin` אחרי חוסר פעילות עלולה לקחת 1–2 שניות ראשונות (סביר לחלוטין על **Vercel Pro**).

## 2. ארכיטקטורת 4 השכבות והתאמות לקוד הקיים

1. **בידוד Route Groups (`(frontend)` מול `(payload)`):**
   - כיום `src/app/layout.tsx` יושב בשורש `src/app/`. כדי למנוע קינון כפול של `<html>` ו-`<body>`, מעבירים את כל נתיבי האתר הציבורי ל-`src/app/(frontend)/` (`layout.tsx`, `globals.css`, `page.tsx`, `countries`, `muchicard`, `tools`, `community`, `accessibility`, `privacy`, `not-found.tsx`, `opengraph-image.tsx`) — כתובות ה-URL הציבוריות אינן משתנות כלל.
   - פאנל הניהול של Payload ממוקם ב-`src/app/(payload)/` בנתיב `/admin`, ודף הדמו הישן `src/app/admin/page.tsx` מוסר במעבר לפרודקשן.
   - קבצי השורש `robots.ts`, `sitemap.ts`, `favicon.ico` ונתיבי `src/app/api/*` נשארים בשורש `src/app/`.
2. **הפרדת API, `next.config.ts` `headers()` והחרגה מפורשת ב-`src/proxy.ts`:**
   - ממשק ה-API של Payload יוגדר תחת `routes: { api: '/api/cms' }` כדי למנוע התנגשות עם `/api/search`, `/api/revalidate` ובעתיד `/api/webhooks/grow`.
   - כותרות `X-Robots-Tag: noindex, nofollow` (לסביבת Staging ולנתיב `/admin`) מוגדרות ב-`headers()` בתוך `next.config.ts` (נקבע בזמן Build, ולכן הפעלת `ALLOW_INDEXING=true` ב-Cutover מחייבת Redeploy).
   - ה-`matcher` של `src/proxy.ts` מצומצם לתבניות Legacy (`/index.php`, `*.html`, נתיבי עברית/דינמיים ו-`410`) **ובנוסף `/:path+/`** (לשמירת נרמול trailing slash עם `skipTrailingSlashRedirect: true`), ומחריג מפורשות את `/admin` ו-`/api/cms` כדי שגולשים רגילים בעמודים החדשים לא ישלמו תקורת Node.js runtime. הפניות `301` נגזרות ממקור אמת יחיד (`url_master.csv` -> `src/data/redirects.json`, עם אופציה לייצוא אוטומטי של עד 950 כתובות ASCII סטטיות 1:1 ל-Vercel Bulk Redirects במסגרת המכסה החינמית).
3. **בידוד CSS ו-Tailwind v4 (`next.config.ts`):**
   - עוטפים את `next.config.ts` ב-`withPayload()`, ומוודאים ש-`turbopack.rules["*.css"]` ו-`experimental.inlineCss` אינם פוגעים ב-`@payloadcms/next/css`.
   - בקובץ `src/app/(payload)/custom.scss` **לעולם לא** מייבאים `@import "tailwindcss";` גלובלית (כדי ש-Preflight לא ישבור טבלאות וטפסים של Payload); קומפוננטות מותאמות ב-`/admin` נעטפות במחלקה ייעודית `.twp` או נכתבות ב-CSS נקי עם משתני צבעי מוצ׳ילר.
4. **שכבת הנתונים ורענון Cache לפי Tags (`src/lib/data/index.ts` ו-`src/lib/cache.ts`):**
   - עמודי האתר הציבורי ממשיכים לקרוא אך ורק לפונקציות ב-`src/lib/data/index.ts`. בפרודקשן מחליפים את גוף הפונקציות לשליפה דרך Payload Local API (`getPayload({ config })`) של מסמכים מפורסמים בלבד (`_status: 'published'`), ללא קריאה ל-`headers()`/`cookies()` בתוך `unstable_cache`.
   - כל `afterChange` / `afterDelete` hook ב-Payload קורא לפונקציה הקיימת `revalidateContent()` ב-`src/lib/cache.ts` (ולא רק ל-`revalidatePath`) כדי לנקות במקביל את תגיות המטמון `CACHE_TAGS` (כולל `searchIndex` עבור `/api/search`) ואת הנתיבים הרלוונטיים.
5. **חיבור Pooler, מיגרציות ואבטחת Supabase (`PostgREST` / `RLS`):**
   - **מערכת Auth אחת:** Payload מנהל את אימות המנהלים והעורכים (`users`); לא משתמשים במקביל ב-`Supabase Auth` לפאנל.
   - **ללא `push: true` בפרודקשן והפרדת פורטים ב-Supabase:** בזמן ריצה רגילה על Vercel מתחברים דרך **Transaction Pooler (פורט `6543`)** כדי למנוע מיצוי חיבורים; ניהול סכמה מתבצע אך ורק דרך `pnpm payload migrate` בשלב ה-Build/CI מול **Direct / Session Pooler (פורט `5432`)**.
   - **סגירת חשיפת PostgREST:** מכיוון ש-Payload מתחבר ל-Postgres כמשתמש שרת ועוקף RLS בעוד Supabase חושף כברירת מחדל את סכמת `public` דרך `/rest/v1/`, מבודדים את טבלאות Payload בסכמת Postgres נפרדת (למשל `payload`) שאינה חשופה ל-PostgREST **או** מריצים סקריפט SQL לאחר מיגרציה שנועל את כל הטבלאות עם `ENABLE ROW LEVEL SECURITY` ואפס policies ל-`anon`/`authenticated`.
6. **הפרדת מדיה ופרטיות תיקון 13 (`@payloadcms/storage-s3`):**
   - דלי ציבורי `media` למדריכים ועמודים: מוגדר עם `disablePayloadAccessControl: true` ו-`generateFileURL` המפנה ישירות ל-CDN הציבורי של Supabase Storage (יחד עם אישור הדומיין ב-`images.remotePatterns` ב-`next.config.ts`) כדי שתעבורת תמונות ציבורית לא תעבור דרך Vercel Functions.
   - דלי פרטי `private-selfies` להרשמות מוצ׳יקארד: שומר על Payload Access Control פעיל (גישה ל-`admin` מאומת בלבד בהזרמה מאובטחת), עם שדה מעקב `selfieDeletedAt` ומדיניות מחיקה אוטומטית (`Vercel Schedule` או `pg_cron`) X ימים לאחר אישור והנפקת הכרטיס בהתאם לתיקון 13.

## 3. מיפוי הקולקציות (1:1 מול `src/types/muchiler.ts`)

| קולקציה (`slug`) | תואמת לטיפוס בקוד | שדות מרכזיים והערות |
| :--- | :--- | :--- |
| `countries` (מדינות ומדריכים) | `Country`, `GuideChapter`, `GuideSubSection` | `legacyId` ממוספר עם Namespace (`k2:{id}` / `joomla:{id}` למיגרציה אידמפוטנטית), `slug`, `legacyUrl`, `nameHe`, `nameEn`, `flag`, `region`, `heroPalette`, `bestSeason`, `currencyName`, `currencyCode`, `visaSummary`, `zeroFeeAtms`, `whatsappGroupUrl`, `isFullGuideReady`, `highlights`, ומערך `chapters` (לשימור סרגל הקפיצה) שבו בכל פרק שדה `Lexical` עשיר אחד עם בלוקים מובנים (`ActionCard`, `QuickLinks`, `WarningBox`, `DataTableBlock`, `EmbedBlock`) במקום קינון בן 3 רמות. טיוטות פעילות (`versions: { drafts: true }`). |
| `sub-guides` (תתי-מאמרים `Hub & Spoke`) | נתיבי `/countries/[slug]/[subSlug]` | `legacyId` (`k2:{id}` / `joomla:{id}`), `country` (`relationship` ל-`countries`), `slug`, `legacyUrl`, כותרת, שדה `Lexical` שטוח אחד (`content`, ללא `chapters[]`) עם תוכן עניינים אוטומטי מ-`H2`, שדות SEO ייעודיים, וחיווט מלא ל-`sitemap.ts`, `CACHE_TAGS` ואינדקס החיפוש. טיוטות פעילות (`versions: { drafts: true }`). |
| `benefits` (עסקי מוצ׳יקארד — 800+) | `MuchicardBenefit` | `legacyId` מורכב (`k2:{parent_id}:{sha256_8}`), `country` (`relationship` ל-`countries`), `city`, `category` (כולל `מסעדות`), `nameHe`, `nameEn?`, `discountBadge`, `discountBadgeEn?`, `discountItems`, `description`, `address`, `whatsappPhone?`, `whatsappLang?` (`he`/`en`/`es`), שדות וואטסאפ משני, `isIsraeliFriendly`, `isKosherFriendly`, `isLogoImage`, `imageUrl`/`coverImageUrl`, `couponCode`, `bookingUrl`, `entradaUrl`, `reviewsUrl`, `instagramUrl`, `websiteUrl`, `exclusionNote`. טיוטות פעילות (`versions: { drafts: true }`). |
| `safety-warnings` (אזהרות ודיס-המלצה) | `SafetyWarning` | `country` (`relationship` ל-`countries`), `city`, `severity` (`critical`/`warning`), `title`, `details`. |
| `partner-tools` (שירותים ואפיליאייט) | `PartnerTool` | `name`, `shortTitle`, `tagline`, `badge`, `href`, `couponCode`, `iconName`, `featuredOnHome`, `category`. |
| `hot-updates` (עדכונים חמים) | `HotUpdate` | `country` (`relationship`), `dateLabel`, `tag` (`חירום ובטיחות` / `קרנבל 2027` / `עדכון שטח`), `title`, `summary`, `href`. |
| `community-links` (קישורי קהילה) | `CommunityGuideLink` | `title`, `subtitle`, `badge`, `href`, `iconName`. |
| `muchicard-applications` (הרשמות מוצ׳יקארד) | `MuchicardApplication` | **פרטי ומוגן (`admin` בלבד):** `fullNameEn`, `phone`, `email`, `wantsInsuranceQuote`, `growPaymentStatus`, `growTransactionId`, `status` (`pending_payment` / `pending_review` / `approved` / `rejected`), `selfie` (`relationship` ל-`private-selfies`), `selfieDeletedAt`. |

### תשתית והגדרות גלובליות
- **`users`:** צוות מוצ׳ילר עם תפקידים והרשאות (`admin` — גישה מלאה כולל הרשמות פרטיות; `editor` — תוכן ציבורי בלבד וטיוטות).
- **`media`:** ספריית תמונות ציבורית (`disablePayloadAccessControl: true`, `disableLocalStorage: true` + הפניה ישירה ל-CDN של Supabase, מגבלת משקל `~4MB` להתאמה לגבול `4.5MB` של Vercel Serverless, ו-`images.remotePatterns`), בתוספת hook קבוע (`beforeValidate` / `beforeOperation`) המנרמל שמות קבצים ל-ASCII בטוח (`[a-zA-Z0-9._-]`) למניעת שגיאות `400 InvalidKey` ב-Supabase Storage על שמות בעברית (תוך שמירת השם האנושי ב-`alt`/`originalFilename`), ושדה `sourceHash` (`unique: true, index: true`) לאידמפוטנטיות ברמת ה-DB. **אסטרטגיית דחיסה ו-0 עלויות Image Transformations:**
  - `Payload` ממיר כל תמונה שמועלית פעם אחת בלבד (בזמן ה-Upload ב-`/admin` או בסקריפט המיגרציה) לפורמט `WebP` (איכות `80–82`) באמצעות `sharp` המובנה, ויוצר מראש 3 גדלים קבועים (`imageSizes`: `thumb` `400px`, `card` `800px`, `hero` `1600px`) שנשמרים ישירות ב-Supabase Storage.
  - **לא** משתמשים ב-Supabase Image Transformations (כדי לא לשלם על מכסת תמונות מקור) ובעלייה לפרודקשן מגדירים `images: { unoptimized: true }` ב-`next.config.ts` (כדי לצרוך **0** ממכסת ה-Image Optimization של Vercel תוך שמירה על יתרונות `<Image>`: בחירת הגודל המתאים `card`/`hero` והעברת `width`/`height` מפורשים ברנדרר ה-Lexical למניעת `CLS`, `loading="lazy"`, ו-`priority` לתמונת ה-Hero בלבד).
- **`private-selfies`:** אחסון מוגן לתמונות סלפי של מוצ׳יקארד עם גישה ל-`admin` בלבד ומדיניות מחיקה אוטומטית לפי תיקון 13.
- **`site-settings` (Global):** שערי מטבע (`CurrencyRate[]`), באנר עדכון עליון, קישורי תפריט והגדרות SEO ברירת מחדל.

## 4. שאלות חובה לצוות מוצ׳ילר לפני התחלת פיתוח הפאנל

1. **הרשאות ועורכים:** כמה אנשים נכנסים לעדכן את האתר, והאם צריך תפקיד "עורך טיוטות" שדורש אישור לפני פרסום?
2. **ניהול 800+ עסקים:** האם הם עורכים עסק אחד בכל פעם או שחשוב להם גם ייצוא/ייבוא מאקסל (`CSV`) במכה?
3. **תהליך אישור מוצ׳יקארד:** מהם השלבים המדויקים אחרי תשלום ב-`Grow` והעלאת סלפי, וכמה זמן נדרש לשמור את התמונה (תיקון 13)?
4. **אפיליאייט וקופונים:** כמה פעמים בשנה משתנים קופונים/קישורי שותפים, והאם ירצו ניהול מרוכז ממסך אחד?
5. **כאבים מ-Joomla:** מה הפעולה שהכי מתסכלת אותם היום במערכת הישנה שהיו רוצים לפתור קודם כול?

## 5. תוכנית ביצוע ב-5 שלבים (לאחר חתימת חוזה)

1. **שלב ראשון — תשתית Payload, Route Groups ו-Supabase:**
   הקמת `Supabase Pro` (Postgres + דליים `media` ו-`private-selfies`), העברת האתר הציבורי ל-`src/app/(frontend)/`, הסרת דמו `src/app/admin/page.tsx`, התקנת `Payload CMS v3` + `@payloadcms/db-postgres` + `@payloadcms/storage-s3` תחת `src/app/(payload)/` עם `routes.api = '/api/cms'`, הגדרת עברית RTL ו-`custom.scss` מבודד מ-Tailwind Preflight, בניית כל הקולקציות והרצת מיגרציות (`pnpm payload migrate`).
2. **שלב שני — אבטחה, נעילת PostgREST ורענון Cache:**
   הקשחת Access Control בכל קולקציה (קריאה ציבורית רק ל-`_status: 'published'`, וחסימת `muchicard-applications` ו-`private-selfies` ל-`admin` בלבד), נעילת חשיפת PostgREST / RLS ב-Supabase, הגדרת `X-Robots-Tag: noindex, nofollow` ב-`headers()` של `next.config.ts` לצד החרגת `/admin` ו-`/api/cms` ב-`src/proxy.ts`, וחיבור `afterChange` / `afterDelete` hooks לקריאה ל-`revalidateContent()` ב-`src/lib/cache.ts`.
3. **שלב שלישי — חיבור האתר הקיים ומוצ׳יקארד:**
   הסבת הפונקציות ב-`src/lib/data/index.ts` לשליפה מ-Payload Local API, חיבור `/api/search` לאינדקס הדינמי, חיבור `MuchicardSignupModal` ב-Server Action מאובטח לשמירת הרשמה + סלפי פרטי ומעבר לתשלום ב-`Grow`, והגדרת ניקוי אוטומטי של סלפי ישנים לפי תיקון 13.
4. **שלב רביעי — מיגרציית תוכן מ-Joomla ו-CSV:**
   הרצת תהליך המיגרציה המלא לפי המפרט המחייב ב-[`docs/MIGRATION_RUNBOOK.md`](./MIGRATION_RUNBOOK.md): תרגול Seed מלא ב-Docker Postgres מקומי לפני Staging, המרת מדריכים בונה-Lexical ישיר (0% AI), חילוץ מוצ׳יקארד עם Dual-Run ואימות דטרמיניסטי, שכבת `manual_overrides.json` לתיקוני QA אנושיים, סקריפט Seed אידמפוטנטי מול פורט `5432` עם `_status: 'published'`, ובדיקת Playwright + `audit-site.mjs` ב-Staging.
5. **שלב חמישי — בקרת איכות, SEO, Bandwidth ו-Cutover:**
   הרצת `pnpm audit:seo` (`scripts/audit-site.mjs`) על 100% מכתובות `redirects.json`, בדיקת אבטחה ממוקדת על הרשאות Payload, סגירת PostgREST ודלי הסלפי הפרטי, מעבר ל-**Vercel Pro**, הגדרת `images: { unoptimized: true }` ב-`next.config.ts` (לאחר שכל התמונות דחוסות כ-`WebP` ב-Payload), הפעלת **Vercel Firewall Bot Protection** + חסימת בוטים אגרסיביים ב-`robots.ts`, הגדרת `ALLOW_INDEXING=true` ו-`NEXT_PUBLIC_SITE_URL`, והחלפת DNS.

## 6. כללי כתיבה להכנה חלקה לשדרוג עתידי ל-Payload v4 (אומת מול מדריך המעבר הרשמי)

בפרודקשן עובדים על **Payload v3 היציב (`v3.94+`)**, ומקפידים על הכללים הבאים מהיום הראשון כדי שהשדרוג ל-v4 (כאשר יהפוך ליציב) יהיה חלק וללא שבירות שקטות:

- **הגדרה מפורשת ב-Local API (`overrideAccess` ו-`depth`):** בכל קריאה ל-`payload.find` / `findByID` / `create` / `update` / `delete` מגדירים תמיד מפורשות `overrideAccess: false` (כשפועלים בשם משתמש עם `user`) או `overrideAccess: true` (לשליפות מערכת/מיגרציות), וכן `depth` מפורש (`depth: 1` או `depth: 2`) — ב-v4 ברירת המחדל של `overrideAccess` משתנה ל-`false` וברירת המחדל של `depth` יורדת מ-`2` ל-`1`.
- **עורך `Lexical` בלבד:** משתמשים אך ורק ב-`@payloadcms/richtext-lexical` (עורך `Slate` מוסר לחלוטין ב-v4).
- **העלאות ומדיה נקיות:** שומרים על הגדרת `upload` תקנית ללא hooks כבדים של `Sharp` בתוך הקולקציות, כדי להקל על המעבר ל-`@payloadcms/transformer-sharp` ב-v4.
- **קשרים, הרשאות וגרסאות מפורשות:** מעדיפים שדות `relationship` רגילים (ולא `@payloadcms/plugin-nested-docs`, שמוחלף ב-Hierarchies מובנים ב-v4), מגדירים `access` מפורש לכל קולקציה ו-Global, ומציינים במפורש `versions: { drafts: true }` או `versions: false` (ב-v4 היסטוריית גרסאות מופעלת כברירת מחדל).
- **טיפוסי TypeScript ו-Hooks מודולריים:** מייבאים תמיד טיפוסים מהקובץ האוטומטי `payload-types.ts`, ושומרים `hooks` כפונקציות עצמאיות בקבצים נפרדים ולא כפונקציות אנונימיות בתוך הגדרת הקולקציה.
