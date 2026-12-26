# ארכיטקטורת פאנל ניהול (CMS) — מוצ׳ילר (`muchiler.co.il`)

> **סטטוס:** מסמך תכנון לשלב הפרודקשן בלבד (לא מותקן עדיין ב-POC; לא מתקינים חבילות Payload לפני חתימת חוזה).
> **מטרה:** החלטה ארכיטקטונית מוסכמת ומוקשחת טכנית למבנה מערכת ניהול התוכן כדי למנוע בניית פאנל מאפס ולשמש נקודת פתיחה מדויקת ל-Antigravity ברגע שמתחילים פרודקשן.

## 1. ההחלטה הארכיטקטונית

- **בחירה:** `Payload CMS v3` יציב (`v3.94.2+` / `v3.97+`, תואם רשמית ל-`Next.js 16.5.0` (`>=16.4.5 <17`), ל-`React 19.3.1` (`^19.3.1`) ול-`Node.js 22.23.5+` או `24.22.3+`; **לא** מתקינים `Payload v4` שנמצא נכון לדצמבר 2026 ב-beta — `v4.0.0-beta.15`) שמותקן ישירות בתוך פרויקט ה-`Next.js` הקיים ומחובר למסד הנתונים `Supabase PostgreSQL` (`@payloadcms/db-postgres` עם `blocksAsJSON: true`) ולאחסון `Supabase Storage` דרך `@payloadcms/storage-s3` (`forcePathStyle: true`).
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
  - **אסטרטגיית Caching — נשארים על `unstable_cache` + `revalidateTag` (ללא `cacheComponents: true`):** למרות ש-`'use cache'` יציב ב-Next.js 16, שילוב `cacheComponents: true` עם Payload v3 עדיין מציג מקרי קצה לא נעימים (כולל נתיבי 404 שמחזירים סטטוס `HTTP 200` בסטרימינג וריצודי UI / fast-refresh ב-`/admin`). לאתר SEO עם מאות כתובות מאונדקסות, `unstable_cache` + `revalidateTag` היא הבחירה הבטוחה והיציבה יותר נכון לדצמבר 2026.

## 2. ארכיטקטורת 4 השכבות והתאמות לקוד הקיים

1. **בידוד Route Groups (`(frontend)` מול `(payload)`):**
   - כיום `src/app/layout.tsx` יושב בשורש `src/app/`. כדי למנוע קינון כפול של `<html>` ו-`<body>`, מעבירים את כל נתיבי האתר הציבורי ל-`src/app/(frontend)/` (`layout.tsx`, `globals.css`, `page.tsx`, `countries`, `muchicard`, `tools`, `community`, `accessibility`, `privacy`, `not-found.tsx`, `opengraph-image.tsx`) — כתובות ה-URL הציבוריות אינן משתנות כלל.
   - פאנל הניהול של Payload ממוקם ב-`src/app/(payload)/` בנתיב `/admin`, ודף הדמו הישן `src/app/admin/page.tsx` מוסר במעבר לפרודקשן.
   - קבצי השורש `robots.ts`, `sitemap.ts`, `favicon.ico` ונתיבי `src/app/api/*` נשארים בשורש `src/app/`.
2. **הפרדת API, `next.config.ts` `headers()` והחרגה מפורשת ב-`src/proxy.ts`:**
   - ממשק ה-API של Payload יוגדר תחת `routes: { api: '/api/cms' }` כדי למנוע התנגשות עם `/api/search`, `/api/revalidate` ובעתיד `/api/webhooks/grow`.
   - כותרות `X-Robots-Tag: noindex, nofollow` (לסביבת Staging ולנתיב `/admin`) מוגדרות ב-`headers()` בתוך `next.config.ts` (נקבע בזמן Build, ולכן הפעלת `ALLOW_INDEXING=true` ב-Cutover מחייבת Redeploy).
   - ה-`matcher` של `src/proxy.ts` מצומצם לתבניות Legacy (`/index.php`, `*.html`, נתיבי עברית/דינמיים ו-`410`) **ובנוסף `/:path+/`** (לשמירת נרמול trailing slash עם `skipTrailingSlashRedirect: true`), ומחריג מפורשות את `/admin` ו-`/api/cms` כדי שגולשים רגילים בעמודים החדשים לא ישלמו תקורת Node.js runtime. **אזהרה חשובה:** קיימות באתר כתובות Joomla ישנות **ללא סיומת `.html` וללא עברית** (לדוגמה `/max`, `/proffesor/*`, `/general/*`, `/brazil/carnival/*`) — צמצום גס של ה-`matcher` יפיל אותן ל-`404`. הפתרון המועדף: מכיוון שיש כ-`563` עמודים פעילים, ייצוא כל ההפניות הסטטיות 1:1 (נגזר ממקור אמת יחיד `url_master.csv` → `build_redirects.py`) ל-**Vercel Bulk Redirects** (חינמי עד `1,000` הפניות ב-Vercel Pro, ריצה של `0ms` ב-Edge), כך ש-`src/proxy.ts` יטפל רק ב-`/index.php`, `410`, נתיבים עבריים/דינמיים ו-`/:path+/`.
3. **בידוד CSS, `inlineCss`, Tailwind v4 ו-`Content-Security-Policy` ב-`next.config.ts`:**
   - עוטפים את `next.config.ts` ב-`withPayload()`, ו**מבצעים 3 עדכוני חובה**:
     - **הסרת הכלל הגורף `turbopack.rules["*.css"]`:** הכלל הקיים (`"*.css": { loaders: ["@tailwindcss/turbopack"] }`) חוטף גם CSS Modules ואת סגנונות Payload ושובר טבלאות ב-`/admin`. יש לעבור ל-`@tailwindcss/postcss` (`postcss.config.mjs`) ולבודד את `@import "tailwindcss";` אך ורק בתוך `src/app/(frontend)/globals.css`.
     - **כיבוי `experimental.inlineCss: true`:** דגל זה פועל גלובלית גם על `/admin`, גורם לשכפולי סגנונות/FOUC בממשק הניהול ויש לכבות אותו בשילוב עם Payload.
     - **עדכון `Content-Security-Policy` ו-`X-Frame-Options`:** ה-CSP הנוכחי ב-`next.config.ts` יחסום תמונות חיצוניות ו-Embeds בפרודקשן. חובה להוסיף ל-`img-src` את דומיין **Supabase Storage CDN**, להוסיף **`frame-src`** ל-YouTube / Google Maps (עבור `EmbedBlock`), לעדכן `script-src`/`connect-src` לדומייני `GA4`/`GTM` ולהסיר את `clarity.ms`, ובמידה ומפעילים **Payload Live Preview** — לעדכן `X-Frame-Options: DENY` / `frame-ancestors 'none'` ל-`SAMEORIGIN` / `frame-ancestors 'self'`.
   - בקובץ `src/app/(payload)/custom.scss` **לעולם לא** מייבאים `@import "tailwindcss";` גלובלית (כדי ש-Preflight לא ישבור טבלאות וטפסים של Payload); קומפוננטות מותאמות ב-`/admin` נעטפות במחלקה ייעודית `.twp` או נכתבות ב-CSS נקי עם משתני צבעי מוצ׳ילר.
4. **שכבת הנתונים, תקרת `2MB` ורענון Cache + חיפוש צד-שרת (`src/lib/data/index.ts`, `src/lib/cache.ts`, `/api/search`):**
   - עמודי האתר הציבורי ממשיכים לקרוא אך ורק לפונקציות ב-`src/lib/data/index.ts`. בפרודקשן מחליפים את גוף הפונקציות לשליפה דרך Payload Local API (`getPayload({ config })`) של מסמכים מפורסמים בלבד (`_status: 'published'`), ללא קריאה ל-`headers()`/`cookies()` בתוך `unstable_cache`.
   - **שמירה מתחת לתקרת `2MB` של Next.js Data Cache:** אין לשמור ב-`unstable_cache` מפתח יחיד עם כל המדינות המלאות (`getAllCountriesFull`) או כל 800+ עסקי מוצ׳יקארד (`getMuchicardBenefits`). בפרודקשן עוברים לשליפות Payload פר-מדינה (`where: { slug }` / `where: { country }`) ועם `select` מצומצם בלבד (ולפני שליפה מוודאים slug תקף כדי שסורקי 404 לא ינפחו מפתחות קאש).
   - **העברת `/api/search` לסינון צד-שרת:** במקום לשלוח ~`1,500` פריטים (`~0.7–1.2MB` JSON) לכל מטייל בסלולר חלש, מחליפים את `GET /api/search` לשאילתת `?q=...` שמחזירה `Top ~25` תוצאות מסוננות בצד השרת (Postgres `pg_trgm` או חיפוש על אינדקס קאש בשרת).
   - כל `afterChange` / `afterDelete` hook ב-Payload קורא לפונקציה הקיימת `revalidateContent()` ב-`src/lib/cache.ts` (ולא רק ל-`revalidatePath`) כדי לנקות במקביל את תגיות המטמון `CACHE_TAGS` (כולל `searchIndex` עבור `/api/search`) ואת הנתיבים הרלוונטיים.
5. **חיבור Pooler, מיגרציות ואבטחת Supabase (`PostgREST` / `RLS`):**
   - **מערכת Auth אחת:** Payload מנהל את אימות המנהלים והעורכים (`users`); לא משתמשים במקביל ב-`Supabase Auth` לפאנל.
   - **ללא `push: true` בפרודקשן והפרדת פורטים ב-Supabase:** בזמן ריצה רגילה על Vercel מתחברים דרך **Transaction Pooler (פורט `6543`)** כדי למנוע מיצוי חיבורים; ניהול סכמה מתבצע אך ורק דרך `pnpm payload migrate` בשלב ה-Build/CI מול **Direct / Session Pooler (פורט `5432`)**.
   - **סגירת חשיפת PostgREST:** מכיוון ש-Payload מתחבר ל-Postgres כמשתמש שרת ועוקף RLS בעוד Supabase חושף כברירת מחדל את סכמת `public` דרך `/rest/v1/`, מבודדים את טבלאות Payload בסכמת Postgres נפרדת (למשל `payload`) שאינה חשופה ל-PostgREST **או** מריצים סקריפט SQL לאחר מיגרציה שנועל את כל הטבלאות עם `ENABLE ROW LEVEL SECURITY` ואפס policies ל-`anon`/`authenticated`.
6. **הפרדת מדיה, סלפי מוקשח ופרטיות תיקון 13 (`@payloadcms/storage-s3`):**
   - דלי ציבורי `media` למדריכים ועמודים: מוגדר עם `disablePayloadAccessControl: true` ו-`generateFileURL` המפנה ישירות ל-CDN הציבורי של Supabase Storage (יחד עם אישור הדומיין ב-`images.remotePatterns` וב-`img-src` ב-CSP של `next.config.ts`) כדי שתעבורת תמונות ציבורית לא תעבור דרך Vercel Functions.
   - דלי פרטי `private-selfies` להרשמות מוצ׳יקארד: שומר על Payload Access Control פעיל (גישה ל-`admin` מאומת בלבד בהזרמה מאובטחת), עם שדה מעקב `selfieDeletedAt`.
   - **הקשחת העלאת סלפי ואנטי-בוט:** מאחר שברירת המחדל של Next.js Server Actions היא **`1MB`** והגבול של Vercel Serverless הוא **`4.5MB`** (וסלפי מאייפון הוא לרוב `3–8MB` ובפורמט `HEIC`), מבצעים **הקטנה ודחיסה בצד הלקוח** (`Canvas` ל-~`1000px`, `<400KB`, `WebP`/`JPEG`) או משתמשים ב-**Signed Upload URL** ישיר ל-Supabase, לצד **הגנת בוטים / Rate Limiting** (Turnstile / Vercel WAF).
   - **מחיקה אוטומטית כפולה (תיקון 13):** `Vercel Cron` או `pg_cron` מוחק אוטומטית (א) תמונות סלפי מאושרות X ימים לאחר הנפקת הכרטיס, ו-(ב) תמונות סלפי "יתומות" של בקשות **`pending_payment` שננטשו אחרי `48–72` שעות**.

## 3. מיפוי הקולקציות (1:1 מול `src/types/muchiler.ts`)

| קולקציה (`slug`) | תואמת לטיפוס בקוד | שדות מרכזיים והערות |
| :--- | :--- | :--- |
| `countries` (מדינות ומדריכים) | `Country`, `GuideChapter`, `GuideSubSection` | `legacyId` ממוספר עם Namespace (`k2:{id}` / `joomla:{id}` למיגרציה אידמפוטנטית), `slug`, `legacyUrl`, `nameHe`, `nameEn`, `flag`, `region`, `heroPalette`, `bestSeason`, `currencyName`, `currencyCode`, `visaSummary`, `zeroFeeAtms`, `whatsappGroupUrl`, `isFullGuideReady`, `highlights`, ומערך `chapters` (לשימור סרגל הקפיצה) שבו בכל פרק שדה `Lexical` עשיר אחד עם בלוקים מובנים (`ActionCard`, `QuickLinks`, `WarningBox`, `DataTableBlock`, `EmbedBlock`) במקום קינון בן 3 רמות. טיוטות פעילות (`versions: { drafts: true, maxPerDoc: 10 }` למניעת ניפוח Postgres ב-Supabase Micro). |
| `sub-guides` (תתי-מאמרים `Hub & Spoke`) | נתיבי `/countries/[slug]/[subSlug]` | `legacyId` (`k2:{id}` / `joomla:{id}`), `country` (`relationship` ל-`countries`), `slug`, `legacyUrl`, כותרת, שדה `Lexical` שטוח אחד (`content`, ללא `chapters[]`) עם תוכן עניינים אוטומטי מ-`H2`, שדות SEO ייעודיים, וחיווט מלא ל-`sitemap.ts`, `CACHE_TAGS` ואינדקס החיפוש. טיוטות פעילות (`versions: { drafts: true, maxPerDoc: 10 }`). |
| `articles` / `directory-items` *(ייקבע סופית ב-Phase 0)* | `113` מאמרים כלליים + `234` פריטי `/proffesor/*/item/*` (חב״ד/התנדבות/דואר) | **כיסוי מעל 60% מעמודי האתר הישן (`347/563`):** יוחלט ב-Phase 0 על סמך נתוני `GSC` האם לפתוח קולקציית `articles` / `directory-items` ייעודית (נתיבי `/guides/[slug]` או `/directory/[type]/[slug]`) או להרחיב את `sub-guides` עם `country` אופציונלי ושדה מבחין `section` (`country-subguide` / `general-article` / `chabad` / `volunteering` / `post`). טיוטות פעילות (`versions: { drafts: true, maxPerDoc: 10 }`). |
| `benefits` (עסקי מוצ׳יקארד — 800+) | `MuchicardBenefit` | `legacyId` מורכב (`k2:{parent_id}:{sha256_8}`), `country` (`relationship` ל-`countries`), `city`, `category` (כולל `מסעדות`), `nameHe`, `nameEn?`, `discountBadge`, `discountBadgeEn?`, `discountItems`, `description`, `address`, `whatsappPhone?`, `whatsappLang?` (`he`/`en`/`es`), שדות וואטסאפ משני, `isIsraeliFriendly`, `isKosherFriendly`, `isLogoImage`, `imageUrl`/`coverImageUrl`, `couponCode`, `bookingUrl`, `entradaUrl`, `reviewsUrl`, `instagramUrl`, `websiteUrl`, `exclusionNote`. טיוטות פעילות (`versions: { drafts: true, maxPerDoc: 10 }`). |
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
3. **תהליך אישור מוצ׳יקארד והצלבת תשלום מול `Grow`:** מהם השלבים המדויקים אחרי תשלום ב-`Grow` והעלאת סלפי, כיצד מצליבים תשלום ב-Phase 1 כשאין Webhook ושם המשלם/המייל שונים מהטופס (query param / שדה הערה / מזהה הפניה), וכמה זמן נדרש לשמור תמונה מאושרת (תיקון 13, לצד מחיקת בקשות `pending_payment` נטושות אחרי `48–72` שעות)?
4. **אפיליאייט וקופונים:** כמה פעמים בשנה משתנים קופונים/קישורי שותפים, והאם ירצו ניהול מרוכז ממסך אחד?
5. **כאבים מ-Joomla:** מה הפעולה שהכי מתסכלת אותם היום במערכת הישנה שהיו רוצים לפתור קודם כול?
6. **אנליטיקס ותיקון 13 (`GA4`/`GTM`):** האם היועץ המשפטי של הלקוח דורש **Cookie Consent Banner / Google Consent Mode v2** עבור `GA4`/`GTM` לפני העלייה לאוויר?

## 5. תוכנית ביצוע ב-6 שלבים (לאחר חתימת חוזה)

1. **`Phase 0` — אבחון Joomla, GSC ונעילת ארכיטקטורת תוכן (לפני בניית קולקציות):**
   קבלת `MySQL Dump`, מדיה וגישות `GSC`/`GA4` ([`docs/CLIENT_ONBOARDING.md`](./CLIENT_ONBOARDING.md)), בדיקת אקסל מוצ׳יקארד, הרצת `00_db_biopsy.py`, קבלת החלטה על `234` פריטי `/proffesor/*/item/*` ו-`113` המאמרים הכלליים, ונעילת `url_master.csv`.
2. **שלב ראשון — תשתית Payload, Route Groups, `next.config.ts` ו-Supabase:**
   הקמת `Supabase Pro` (Postgres + דליים `media` ו-`private-selfies`), העברת האתר הציבורי ל-`src/app/(frontend)/`, הסרת דמו `src/app/admin/page.tsx` ונתיב הפיתוח `src/app/design-lab`, התקנת `Payload CMS v3` יציב + `@payloadcms/db-postgres` (`blocksAsJSON: true`) + `@payloadcms/storage-s3` תחת `src/app/(payload)/` עם `routes.api = '/api/cms'`, עדכון `next.config.ts` (`CSP`, הסרת `turbopack.rules["*.css"]`, כיבוי `inlineCss`), הגדרת עברית RTL ו-`custom.scss` מבודד, בניית כל הקולקציות עם `versions: { drafts: true, maxPerDoc: 10 }`, והרצת מיגרציות (`pnpm payload migrate`).
3. **שלב שני — אבטחה, נעילת PostgREST ורענון Cache:**
   הקשחת Access Control בכל קולקציה (קריאה ציבורית רק ל-`_status: 'published'`, וחסימת `muchicard-applications` ו-`private-selfies` ל-`admin` בלבד), נעילת חשיפת PostgREST / RLS ב-Supabase, הגדרת `X-Robots-Tag: noindex, nofollow` ב-`headers()` של `next.config.ts` לצד החרגת `/admin` ו-`/api/cms` ב-`src/proxy.ts`, וחיבור `afterChange` / `afterDelete` hooks לקריאה ל-`revalidateContent()` ב-`src/lib/cache.ts`.
4. **שלב שלישי — חיבור האתר הקיים, חיפוש צד-שרת ומוצ׳יקארד:**
   הסבת הפונקציות ב-`src/lib/data/index.ts` לשליפות Payload פר-מדינה (שמירה מתחת לתקרת `2MB` Data Cache), העברת `GET /api/search` לסינון צד-שרת (`?q=...`), חיבור `MuchicardSignupModal` ב-Server Action מאובטח (דחיסת סלפי `<400KB` או Signed Upload URL + הגנת בוטים + הצלבת תשלום `Grow`), והגדרת ניקוי אוטומטי כפול של סלפי (מאושרים ונטושים) לפי תיקון 13.
5. **שלב רביעי — מיגרציית תוכן מ-Joomla ו-CSV:**
   הרצת תהליך המיגרציה המלא לפי המפרט המחייב ב-[`docs/MIGRATION_RUNBOOK.md`](./MIGRATION_RUNBOOK.md): תרגול Seed מלא ב-Docker Postgres מקומי לפני Staging, המרת מדריכים בונה-Lexical ישיר (0% AI) תוך **שימור המבנה המשודרג ו-`PeruRouteMap` של פרו**, חילוץ מוצ׳יקארד עם Dual-Run ואימות דטרמיניסטי, שכבת `manual_overrides.json` לתיקוני QA אנושיים, סקריפט Seed אידמפוטנטי מול פורט `5432` עם `_status: 'published'`, ובדיקת Playwright + `audit-site.mjs` ב-Staging.
6. **שלב חמישי — בקרת איכות, `GA4`/תיקון 13, SEO, Bandwidth ו-Cutover:**
   מעבר ל-**Vercel Pro** (כולל Bulk Redirects עד `1,000` כתובות), חיבור `GA4`/`GTM` + `Consent Mode v2` והסרת `NEXT_PUBLIC_CLARITY_ID`, הרצת `pnpm audit:seo` (`scripts/audit-site.mjs`) על 100% מכתובות ההפניה, בדיקת אבטחה ממוקדת על הרשאות Payload, סגירת PostgREST ודלי הסלפי הפרטי, הגדרת `images: { unoptimized: true }` ב-`next.config.ts`, הפעלת **Vercel Firewall Bot Protection** + חסימת בוטים אגרסיביים ב-`robots.ts`, הגדרת `ALLOW_INDEXING=true` + **Redeploy** ו-`NEXT_PUBLIC_SITE_URL`, והחלפת DNS.

## 6. כללי כתיבה להכנה חלקה לשדרוג עתידי ל-Payload v4 (אומת מול מדריך המעבר הרשמי)

בפרודקשן עובדים על **Payload v3 היציב (`v3.94+`)**, ומקפידים על הכללים הבאים מהיום הראשון כדי שהשדרוג ל-v4 (כאשר יהפוך ליציב) יהיה חלק וללא שבירות שקטות:

- **הגדרה מפורשת ב-Local API (`overrideAccess` ו-`depth`):** בכל קריאה ל-`payload.find` / `findByID` / `create` / `update` / `delete` מגדירים תמיד מפורשות `overrideAccess: false` (כשפועלים בשם משתמש עם `user`) או `overrideAccess: true` (לשליפות מערכת/מיגרציות), וכן `depth` מפורש (`depth: 1` או `depth: 2`) — ב-v4 ברירת המחדל של `overrideAccess` משתנה ל-`false` וברירת המחדל של `depth` יורדת מ-`2` ל-`1`.
- **עורך `Lexical` בלבד:** משתמשים אך ורק ב-`@payloadcms/richtext-lexical` (עורך `Slate` מוסר לחלוטין ב-v4).
- **העלאות ומדיה נקיות:** שומרים על הגדרת `upload` תקנית ללא hooks כבדים של `Sharp` בתוך הקולקציות, כדי להקל על המעבר ל-`@payloadcms/transformer-sharp` ב-v4.
- **קשרים, הרשאות וגרסאות מפורשות:** מעדיפים שדות `relationship` רגילים (ולא `@payloadcms/plugin-nested-docs`, שמוחלף ב-Hierarchies מובנים ב-v4), מגדירים `access` מפורש לכל קולקציה ו-Global, ומציינים במפורש `versions: { drafts: true, maxPerDoc: 10 }` (מונע ניפוח Postgres ב-Supabase Micro) או `versions: false` (ב-v4 היסטוריית גרסאות מופעלת כברירת מחדל).
- **טיפוסי TypeScript ו-Hooks מודולריים:** מייבאים תמיד טיפוסים מהקובץ האוטומטי `payload-types.ts`, ושומרים `hooks` כפונקציות עצמאיות בקבצים נפרדים ולא כפונקציות אנונימיות בתוך הגדרת הקולקציה.
