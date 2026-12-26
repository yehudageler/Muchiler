# תוכנית אב — פרויקט מוצ׳ילר (`Muchiler`)

**סטטוס נוכחי:** `POC v4.5` הושלם וחי ציבורית ב-[https://muchiler.vercel.app](https://muchiler.vercel.app) (שפת Stitch + שדרוג עריכתי רוחבי + מחשבון XE דו-כיווני + 3 סבבי ביקורת אבטחה/יציבות/SEO עם `0` שגיאות). היסטוריית שלבים מלאה שמורה ב-[`docs/CHANGELOG.md`](./CHANGELOG.md).

## השלבים הבאים (Pre-Launch & Production — בסדר ביצוע מחייב)

1. **`Phase 0` — אבחון `Joomla`, נעילת `url_master.csv` וארכיטקטורת תוכן (לפני בניית סכמת Payload):**
   - [ ] קבלת גיבוי `MySQL Dump` + תיקיות מדיה + גישות `GSC`/`GA4` + בדיקה האם קיים גיליון **Excel / Google Sheet** של עסקי מוצ׳יקארד (טופס והודעת בקשה מוכנים ב-[`docs/CLIENT_ONBOARDING.md`](./CLIENT_ONBOARDING.md)).
   - [ ] הרצת סקריפט הביופסיה `00_db_biopsy.py` (אימות קידוד UTF-8, `K2 Extra Fields`, `jos_redirection`, `jos_banner`, ודומייני אפיליאייט יוצאים).
   - [ ] החלטת מוצר ו-SEO מבוססת נתוני `GSC` על `234` פריטי **`/proffesor/*/item/*`** (חב״ד/התנדבות/דואר) ועל `113` המאמרים הכלליים — נתיב ייעודי ב-CMS מול איחוד `301` (ללא Soft 404).
   - [ ] נעילת `url_master.csv` (מקור אמת יחיד לכל הכתובות וההפניות לפני הקמת הקולקציות).
2. **`Supabase Production` + `Payload CMS v3` והתאמת הקוד הקיים** *(פירוט טכני מלא ב-[`docs/CMS_ARCHITECTURE.md`](./CMS_ARCHITECTURE.md))*:
   - [ ] הקמת `Supabase Pro`: בזמן ריצה חיבור דרך **Transaction Pooler (פורט `6543`)**; מיגרציות אך ורק דרך `pnpm payload migrate` מול **Direct / Session Pooler (פורט `5432`)** ללא `push: true`; סגירת `PostgREST` / אכיפת `RLS` מלאה.
   - [ ] הקמת דלי ציבורי `media` (דחיסה חד-פעמית ל-`WebP` בגדלים `400/800/1600px` ב-`sharp`, הגשה ישירה מה-CDN ומעבר ל-`images: { unoptimized: true }` ב-`next.config.ts`) + דלי פרטי `private-selfies` (`admin`-only + מחיקה אוטומטית **גם** X ימים לאחר אישור הכרטיס **וגם** אחרי `48–72` שעות לבקשות `pending_payment` נטושות בהתאם לתיקון 13).
   - [ ] התקנת `Payload CMS v3` יציב (`v3.94.2+` / `v3.97+`, **לא** `v4` beta) תחת `src/app/(payload)/` (`routes.api = '/api/cms'`), העברת האתר ל-`src/app/(frontend)/`, החרגה ב-`src/proxy.ts`, `blocksAsJSON: true`, `versions: { drafts: true, maxPerDoc: 10 }`, עברית RTL כולל תיקון באג `Lexical` (`#19710`), הרשאות `admin`/`editor`, ו-`afterChange` → `revalidateContent()` (הישארות על **`unstable_cache` + `revalidateTag`**, ללא `cacheComponents: true`).
   - [ ] התאמת `next.config.ts`: עדכון **`Content-Security-Policy`** (`img-src` לדומיין Supabase Storage CDN, `frame-src` ל-YouTube/Google Maps עבור `EmbedBlock`, דומייני GA4/GTM והסרת `clarity.ms`, והחלפת `X-Frame-Options: DENY` / `frame-ancestors 'none'` ב-`SAMEORIGIN` / `'self'` אם מופעל Live Preview); **הסרת הכלל הגורף `turbopack.rules["*.css"]`** (מעבר ל-`@tailwindcss/postcss`) וכיבוי **`experimental.inlineCss: true`** למניעת התנגשויות עם CSS של `/admin`.
   - [ ] התאמת שכבת הנתונים וחיפוש לסקייל: מעבר ב-`src/lib/data/index.ts` לשליפות Payload פר-מדינה (`where` + `select` מצומצם) כדי לא לחרוג מתקרת ה-**`2MB` Data Cache** של Next.js, והעברת `GET /api/search` לסינון צד-שרת (`?q=...`, החזרת `Top ~25` תוצאות) במקום הורדת ~`1,500` פריטים לנייד.
3. **הסבת תוכן מ-`Joomla` / `K2` (ללא הזיות AI)** *(פירוט ב-[`docs/MIGRATION_RUNBOOK.md`](./MIGRATION_RUNBOOK.md))*:
   - [ ] תרגול Seed מלא ב-**Docker Postgres מקומי** לפני Supabase Staging.
   - [ ] **מסלול A (100% דטרמיניסטי, 0% AI):** הסבת 27 המדינות, תתי-המדריכים והמאמרים הכלליים / `proffesor` (שנקבעו ב-Phase 0) עם `legacyId` ייחודי (Namespace) — **תוך שימור מלא של המבנה המשודרג ו-`PeruRouteMap` של מדריך פרו (ללא דריסה עיוורת ע״י פלט Joomla גולמי)**. בעריכת טקסטים: מצב `Fact-Lock` + תצוגת `Diff` לאישור אנושי.
   - [ ] **מסלול B (800+ עסקי מוצ׳יקארד ואזהרות):** ייבוא דטרמיניסטי מאקסל אם קיים, או חילוץ `Dual-Run Gemini` + `evidence_quotes` + `review_queue.csv` + שכבת תיקונים קבועה `manual_overrides.json`.
4. **הרשמת `MuchiCard` בפרודקשן:**
   - [ ] חיבור `MuchicardSignupModal` עם **הקטנה/דחיסת סלפי בצד הלקוח** (`~1000px`, `<400KB`, פתרון לגבול `1MB` של Server Actions / `4.5MB` של Vercel ולתמונות אייפון בפורמט `HEIC`) או העלאה ישירה ב-Signed Upload URL ל-Supabase.
   - [ ] הפעלת הגנת בוטים / Rate Limiting (Turnstile / Vercel WAF) לפני שמירה ב-`muchicard-applications` והעלאה ל-`private-selfies`.
   - [ ] הפניה ללינק התשלום של `Grow` (`pay.grow.link/...`, ללא שמירת אשראי) עם מזהה/תהליך מוסכם להצלבת תשלום גם כששם המשלם או המייל שונים, בתוספת Job ניקוי אוטומטי לסלפי מאושרים (אחרי X ימים) ולסלפי נטושים (`pending_payment`, אחרי `48–72` שעות).
5. **אנליטיקס, תיקון 13, ניקיון קוד וסקייל:**
   - [ ] **הסרה/כיבוי של `NEXT_PUBLIC_CLARITY_ID` ו-`PocAnalytics.tsx`** לפני העלייה לאוויר.
   - [ ] בדיקת `/component/banners/click/*`, חיבור חשבון `GA4`/`GTM` הקיים של מוצ׳ילר, מעקב אירועים (וואטסאפ, קופונים, שותפים, הרשמת מוצ׳יקארד) ותיוג `UTM` — **משולב עם רכיב Cookie Consent Banner / Google Consent Mode v2** בהתאם להנחיית היועץ המשפטי של הלקוח (תיקון 13).
   - [ ] פיצול קבצי הקוד הגדולים לפני סקייל: `MuchicardCountryClient.tsx`, `MuchicardSignupModal.tsx`, `SearchOverlay.tsx`, ו-`src/app/countries/[slug]/page.tsx`.
   - [ ] **הסרת נתיב הפיתוח `src/app/design-lab` ו-`src/components/design-lab`** לפני העלייה לפרודקשן.
   - [ ] עדכון מדיניות בוטי אימון AI ב-`src/app/robots.ts` לפי החלטת הבעלים ואיש ה-SEO.
6. **תשתית `Vercel Pro`, פרוטוקול SEO ו-Cutover** *(פירוט ב-[`docs/MIGRATION_RUNBOOK.md`](./MIGRATION_RUNBOOK.md))*:
   - [ ] שדרוג לתוכנית **Vercel Pro** לפני Staging סופי/עלייה מסחרית (חובה לשימוש מסחרי; כוללת מכסה חינמית של **`1,000` Bulk Redirects**) + הפעלת **Vercel Firewall Bot Protection**.
   - [ ] ייצוא כל הכתובות הסטטיות 1:1 (כולל כתובות ללא `.html` כמו `/max`, `/proffesor/*`, `/general/*`) ל-Vercel Bulk Redirects (`0ms` ב-Edge), ושמירת `src/proxy.ts` ל-`/index.php`, `410`, נתיבי עברית/דינמיים ו-`/:path+/`.
   - [ ] בדיקת Playwright במובייל (`390x844`) + דסקטופ, Round-Trip ב-`/admin` Lexical, ו-`2–3` שעות Security Review על הרשאות Payload, `Supabase RLS` ו-`private-selfies`.
   - [ ] הגדרות Production ב-Vercel: `NEXT_PUBLIC_SITE_URL` לדומיין הקנוני, `ALLOW_INDEXING=true` + **Redeploy** (כדי ש-`headers()` ב-`next.config.ts` יסיר את `X-Robots-Tag: noindex`).
   - [ ] החלפת DNS (`A`/`CNAME` בלבד, ללא שינוי MX/SPF/DKIM), הרצת `pnpm audit:seo --expect-indexable` על 100% מהכתובות וההפניות (`0` שגיאות `404` / שרשראות), מחיקת Dump עם PII ממכונות פיתוח, והפעלת לוגר `404` ל-30 הימים הראשונים.
   - [ ] אופציונלי: הוספת `CollectionPage` + `BreadcrumbList` ל-`/countries` ו-`/tools`.

## שלב ב׳ / תוספות עתידיות (Add-ons)
- `Grow Light API + Webhooks (ApproveTransaction)` + הנפקת כרטיס VIP אוטומטית במייל (`Resend`).
- כלי "סל חיסכון אישי" אינטראקטיבי במוצ׳יקארד.
- מודול ניהול "שותפים, באנרים וחסויות" דינמי ב-`/admin` (כולל הזרקה עונתית).
- אינדקס קבוצות וואטסאפ מסונן לפי מדינה ונושא (לאחר קבלת קישורים אמיתיים).
- מפת יבשת SVG אינטראקטיבית ומפות מסלול לשאר המדינות.
- פיצול עמודי השוואה ייעודיים ל-SEO (`/insurance`, `/esim`, `/max`) בהתאם לנתוני `GSC`.
