# תוכנית אב — פרויקט מוצ׳ילר (`Muchiler`)

**סטטוס נוכחי:** `POC v4.5` הושלם וחי ציבורית ב-[https://muchiler.vercel.app](https://muchiler.vercel.app) (שפת Stitch + שדרוג עריכתי רוחבי + מחשבון XE דו-כיווני + 3 סבבי ביקורת אבטחה/יציבות/SEO עם `0` שגיאות). היסטוריית שלבים מלאה שמורה ב-[`docs/CHANGELOG.md`](./CHANGELOG.md).

## השלבים הבאים (Pre-Launch & Production — 3 אבני דרך מחייבות)

### אבן דרך `M1` — אבחון (`Phase 0`), תשתית `Payload`/`Supabase` ומדינה אחת חיה

1. **`Phase 0` — אבחון `Joomla`, נעילת `url_master.csv` וארכיטקטורת תוכן (לפני בניית קולקציות):**
   - [ ] קבלת `MySQL Dump` מסונן (`--ignore-table` לטבלאות PII + העברה מוצפנת, עם חלופת סקריפט PHP/שיתוף מסך אם אין SSH) + תיקיות מדיה + גישות `GSC`/`GA4` + בדיקת אקסל מוצ׳יקארד ([`docs/CLIENT_ONBOARDING.md`](./CLIENT_ONBOARDING.md)).
   - [ ] הרצת `00_db_biopsy.py` (אימות קידוד UTF-8, `K2 Extra Fields`, `jos_redirection`, `jos_banner`, ודומייני אפיליאייט יוצאים).
   - [ ] אישור `GSC` מול ארכיטקטורת 4 התבניות ו-2 הקולקציות (`articles` + `directory-items`) שכבר מתוכננת ב-[`docs/CMS_ARCHITECTURE.md`](./CMS_ARCHITECTURE.md) (סעיף 3.1) לכיסוי `234` פריטי **`/proffesor/*/item/*`** ו-`113` המאמרים הכלליים — סימון אילו Stubs ריקים מאוחדים ב-`301`.
   - [ ] נעילת `url_master.csv` (מקור אמת יחיד לכל הכתובות וההפניות, כולל תיקון `redirects.json` עבור `chabad`/`postoffice`, שימור `/muchicard-il/equipment.html` → `/muchicard/israel`, והסרת wildcards רחבים).
1.5. **`Phase 0.5` — נעילת עיצוב ואחידות ל-4 תבניות האב (2–3 שעות, לפני חיבור 560+ עמודים ל-Payload):**
   - [ ] ביקורת `/browser` ב-`390px` ו-`1440px` על 4 תבניות האב בלבד (דף בית, דף מדינה, מוצ׳יקארד, וכלים/אודות) — איסוף עד 3 ממצאי חוסר אחידות או אזורים משעממים בכל עמוד *לפני* שינוי קוד.
   - [ ] יישור אטומי מול [`docs/DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md): תיקון `[nested-cards]` (כרטיס בתוך כרטיס שנתפס ב-`impeccable detect`), אחידות סקאלת טיפוגרפיה וריווחים ברכיבים המשותפים, ושבירת מונוטוניות במקטעים (גיוון בין רקע לבן, `bg-surface`, ורשימות נקיות עם קווי הפרדה בלי כרטיסים).
   - [ ] ניקוי קלאסי צבע גולמיים שנותרו ב-`src/` והוספת `--color-*: initial;` ל-`@theme inline` ב-`src/app/globals.css` כדי לנעול את הפלטה לקראת בניית עמודי Payload, ולאחריו הרצת `npx impeccable detect` על 4 התבניות (והוספת `DirectionProvider` רק אם משלבים רכיבי Overlay של `shadcn`/Base UI).
2. **הקמת `Supabase Pro` + `Payload CMS v3` מוקשח (2 ספקים בלבד: `Vercel Pro` + `Supabase Pro`, חשבונות על שם הלקוח)** *(פירוט מלא ב-[`docs/CMS_ARCHITECTURE.md`](./CMS_ARCHITECTURE.md))*:
   - [ ] `Supabase Pro` (אזור **EU: `eu-central-1` פרנקפורט** או `eu-west-3` פריז + DPA): בזמן ריצה חיבור **Supavisor Transaction Pooler (`6543`)** עם **`pool: { max: 2, idleTimeoutMillis: 10000, connectionTimeoutMillis: 10000 }`** בסכמת **`public`** (לא `payload`!) + נעילת PostgREST (`ENABLE ROW LEVEL SECURITY` ללא policies + `REVOKE ALL ON SCHEMA public FROM anon, authenticated`) + בדיקת עומס ב-Staging מול `prepared statements`. מיגרציות דרך `pnpm payload migrate` מול פורט `5432` לאחר **`pg_dump` אוטומטי ב-CI**. *(לתקצב `Supabase Small` — `2GB RAM`, +$15/חודש — אם `/admin` ממלא את `Micro 1GB`.)*
   - [ ] **אחסון `Supabase Storage` (שני מופעי `s3Storage()` נפרדים):**
     - `media` ציבורי (`Cache-Control: immutable`, `~15–30GB`/חודש מתוך `250GB` הכלולים ב-`Supabase Pro`, + **גיבוי תקופתי מקומי/חיצוני** כי גיבוי Supabase מגבה DB בלבד).
     - `private-selfies` פרטי (**`clientUploads: false` חובה**, `admin`/אופציונלית `card_manager` בלבד, צפייה דרך נתיב הורדה מאומת `/api/admin/selfie/[id]` עם `audit-logs` ו-Signed URL ל-60 שניות).
   - [ ] התקנת `Payload CMS v3` יציב (**`v3.97.0+`** נעול בכל `@payloadcms/*`, **לא** `v4` beta) תחת `src/app/(payload)/` (`routes.api = '/api/cms'`), העברת האתר ל-`src/app/(frontend)/`, **`graphQL: { disable: true }`**, query-constraint `read` (`_status: { equals: 'published' }`), הרשאת שדה `isAdmin` על `users.roles` ועל שדות סטטוס ב-`muchicard-applications`, נעילת **`users.access.unlock: isAdmin`**, `maxLoginAttempts: 5`, `admin.group` (3 קבוצות נקיות; ללא `drafts` בקולקציות הקטנות), `blocksAsJSON: true`, `trash: true`, `versions: { drafts: true, maxPerDoc: 10 }` רק בארוכות, חיבור **`admin.preview`** (`/api/preview` + `draftMode()`) ותצוגת כרטיס עסק חיה ב-`benefits`, ותיקון באג `Lexical` (`#19710`). הישארות על **`unstable_cache` + `revalidateTag(tag, "max")`** (ועדכון מיידי `{ expire: 0 }` אך ורק ל-`hot-updates`/`safety-warnings`, ללא `cacheComponents: true`).
   - [ ] התאמת `next.config.ts`: `CSP` **משמר-ISR** (ללא nonce גלובלי; `img-src` לדומיין Supabase Storage CDN, `frame-src` ל-YouTube/Google Maps + `sandbox` ב-`EmbedBlock`, חסימת `javascript:` ב-Lexical, שמירת `X-Frame-Options: DENY` / `frame-ancestors 'none'` בשלב א׳), מעבר ל-`@tailwindcss/postcss` (הסרת `turbopack.rules["*.css"]`), כיבוי `experimental.inlineCss: true`, `outputFileTracingExcludes`, `sharp.concurrency(1)`, `maxDuration = 60` על `/api/cms`, והעברת `X-Robots-Tag` מותנה (`ALLOW_INDEXING !== 'true'`) ל-`/:path*` **לפני** צמצום `proxy.ts`.

### אבן דרך `M2` — מיגרציה מלאה, סקייל ו-QA ב-Staging

3. **התאמת שכבת נתונים, `<PayloadImage>`, APIs והסבת תוכן מ-`Joomla`/`K2`** *(פירוט ב-[`docs/MIGRATION_RUNBOOK.md`](./MIGRATION_RUNBOOK.md))*:
   - [ ] `src/lib/data/index.ts` פר-מדינה + `React.cache()` (עם `overrideAccess: false`, `draft: false` ו-`depth` מפורש + בדיקת CI, שמירה מתחת לתקרת `2MB` Data Cache); הרצת **`src/lib/search/engine.ts` בצד השרת** ב-`/api/search?q=...` (לשימור 100% סובלנות לכתיב עברי עם תשובות `~3KB` למובייל) + הקשחת `/api/muchicard?q=...` (`q.length >= 2`, null guards מלאים ל-`nameEn`/`description`, Rate Limiting); עימוד 24 כרטיסים ב-`MuchicardCountryClient`; רכיב **`<PayloadImage>`** עם `srcSet` טבעי מ-`media.sizes` (`thumb`/`card`/`hero`); והגנת `try/catch` ב-`src/lib/cache.ts` + allowlist ב-`/api/revalidate`.
   - [ ] תרגול Seed מלא ב-**Docker Postgres מקומי** לפני Supabase Staging.
   - [ ] **מסלול A (100% דטרמיניסטי, 0% AI):** המרת `countries` (**כולל המרת פרו לפרקי Lexical ברי-עריכה + `PeruRouteMap` מחוברת לנתיבי `/countries/peru/[subSlug]`**), `articles`, ו-`directory-items` (כולל `embassy`) — כולל אימות אוטומטי של **100%** מה-Lexical מול `parseEditorState`, וקישורי HTML לזחילה ל-`/directory/*` ול-`/guides/*`.
   - [ ] **מסלול B (800+ עסקי מוצ׳יקארד + חנויות ציוד בישראל ואזהרות):** ייבוא דטרמיניסטי מאקסל אם קיים, או `Dual-Run Gemini` (paid zero-retention tier + **PII regex redaction** + `[IMG_n]`/`[LINK_n]` placeholders + `hash` עם `citySlug` + `legacy_id_map.json` + **שער מילות מפתח בטיחות בעברית**).
   - [ ] **מניעת לופ אפיליאייט ביום ההשקה:** החלפת 7 כתובות `muchiler.co.il` הישנות ב-`src/data/partners-and-updates.ts` (`partner-tools`/`subOffers`) בקישורי שותפים אמיתיים מתוך `jos_banner` + שער Phase 4 שפוסל כל `muchiler.co.il` בתוכן השותפים.
   - [ ] `src/app/sitemap.ts` דינמי (`revalidate = 3600` + `updatedAt` אמיתי מ-Payload); `generateStaticParams` מוגבל ל-~`80–100` העמודים המובילים מ-GSC (השאר ISR + warmup).
   - [ ] QA ממוקד: **5 מדינות ההכנסה המובילות + אזהרות `critical` חוסמות השקה** (שאר שורות `review_queue.csv` יכולות לעלות כטיוטות לאחר Cutover כדי לא לעכב השקה בשבועות).

### אבן דרך `M3` — מוצ׳יקארד מוקשח, `GA4`/תיקון 13, `Vercel Pro` ו-Cutover

4. **הרשמת `MuchiCard` בפרודקשן (אבטחה, תיקון 13 וזרימה ידנית מול `Grow`):**
   - [x] **ביטול מחולל כרטיס VIP בצד לקוח (`downloadVipCardPng`):** הוסר מ-POC (`2026-12-26`) והוחלף במסך אישור נקי עם חובת סלפי וזרימת הארכת תוקף חודשית (`15 ₪` לחודש).
   - [ ] **הקשחת טופס ודמו לפרודקשן:** הפיכת `SHOW_DEMO_FILL` ל-opt-in קשיח (`=== "true" && NODE_ENV !== "production"`), ללא כל הפקת כרטיס בצד לקוח. הפקת הכרטיס ושליחתו במייל נשארות ידניות על ידי צוות מוצ׳ילר לאחר אימות התשלום (עד 2 ימי עסקים, בדיוק כמו היום).
   - [ ] **העלאת סלפי מאובטחת ומחיקה אוטומטית (תיקון 13):** העלאת סלפי **`required`** דרך Server Action מוגן Turnstile + Rate Limit (דחיסת לקוח `<400KB`, טיפול ב-`HEIC`) + **אימות magic bytes וקידוד מחדש ב-`sharp` (מוחק EXIF/GPS, ללא Signed Upload URL ישיר)** + נתיב הורדה מאומת `/api/admin/selfie/[id]` עם `audit-logs` ו-Signed URL ל-60 שניות + **`Vercel Cron` (`CRON_SECRET`)** למחיקה אוטומטית כפולה (מאושרים X ימים לאחר אישור + בקשות `pending_payment` נטושות אחרי `48-72` שעות + סריקת אובייקטים יתומים בדלי).
   - [ ] **סליקת `Grow` בקישורים סטטיים (`149 ₪` / הארכה `15 ₪` לחודש):** חיבור שני קישורי `pay.grow.link` הקיימים (`NEXT_PUBLIC_GROW_PAYMENT_URL` + `NEXT_PUBLIC_GROW_RENEW_URL`) + עמוד תודה סטטי `/muchicard/thank-you` (Return URL). ללא `prefill` ב-URL וללא Webhook בשלב א׳: הצוות מצליב ידנית ב-`/admin` מול אישור התשלום מ-`Grow` (כמקור האמת היחיד, כולל במקרה של סגירת לשונית לפני Return URL או הזנת פרטים שונים בדף `Grow`). השדה `growTransactionId` נשמר בשלב א׳ כשדה טקסט אופציונלי לתיעוד ידני בלבד (ללא `unique`).
   - [ ] **התראה מיידית על ליד ביטוח (`wantsInsuranceQuote: true`):** שליחת התראה אוטומטית מיידית בעת הגשת טופס שסומן בו ביטוח, במייל (דרך ספק SMTP/Resend של הלקוח) או Webhook ליעד שייקבע ב-`Phase 0`.
5. **אנליטיקס, ניטור שגיאות, תיקון 13, וניקיון קוד:**
   - [ ] **הסרת `NEXT_PUBLIC_CLARITY_ID` ו-`PocAnalytics.tsx`**, יישור **`src/app/privacy/page.tsx`** (תיקון הצהרת שמירת הסלפי + פרטים סטטוטוריים של תיקון 13).
   - [ ] חיבור **`GA4` ישיר (`gtag.js`)** או GTM נעול (אירוע `partner_click` להחלפת `jos_banner.clicks`) + **Cookie Consent Banner / Consent Mode v2** שוויוני (אישור / סירוב / התאמה אישית, ללא Dark Patterns) במצב **`denied` כברירת מחדל** עד אישור עו״ד הלקוח.
   - [ ] חיבור **`Sentry` לניטור שגיאות בפרודקשן** (`@sentry/nextjs`, אזור **EU / פרנקפורט**, עם סינון PII מלא בהתאם לתיקון 13 — ללא שליחת פרטי הרשמה או סלפי, והתראות בזמן אמת על שגיאות צד לקוח/שרת). *אופציונלי בהמשך: הפעלת פלאגין `Sentry` ב-Antigravity לחקירת תקלות חיות.*
   - [ ] **הסרת `src/app/design-lab` ו-`src/components/design-lab`** לפני Cutover; עדכון מדיניות בוטי AI ב-`src/app/robots.ts`.
   - [ ] פיצול קבצים גדולים *(רק מה שנדרש לחיווט Payload לפני השקה; השאר ניתן לדחייה אחרי Cutover)*: `PeruGuideInteractive.tsx` (`1,111` שורות), `SearchOverlay.tsx`, `MuchicardSignupModal.tsx`, `MuchicardCountryClient.tsx`, ו-`src/app/countries/[slug]/page.tsx`.
6. **`Vercel Pro`, פרוטוקול SEO ו-Cutover:**
   - [ ] שדרוג ל-**Vercel Pro** (חשבון הלקוח) + הגדרת **Vercel Functions** לאזור **EU (`fra1` פרנקפורט / `cdg1` פריז)** במקום ברירת המחדל `iad1` (ה-CDN נשאר גלובלי) + הפעלת **Vercel Firewall Bot Protection**.
   - [ ] מפת O(1) מאוחדת ב-`src/proxy.ts` (כיסוי `/media/k2/:path*`, `*.pdf`, `/Page-\d+\.html`, `/itemlist/*`, `/index.php`, `410`, `/:path+/`, `/muchicard-il/equipment.html` → `/muchicard/israel`, וסינון פרמטרי זבל של Joomla ב-1-hop).
   - [ ] הרצת `scripts/audit-site.mjs` המורחב (100% מ-`sitemap.xml` + `url_master.csv` + מוטציות `?Itemid=99`/עברית/אותיות גדולות + בדיקת `canonical` מלא + דומיין Supabase Storage CDN ל-`og:image`), Playwright (`390x844` + דסקטופ), ו-`2–3` שעות Security Review.
   - [ ] הגדרת `NEXT_PUBLIC_SITE_URL` + `ALLOW_INDEXING=true` + **Redeploy** + אימות בו-זמני של `<meta name="robots">`, `X-Robots-Tag`, ו-`/robots.txt`.
   - [ ] החלפת DNS (`A`/`CNAME` בלבד, ללא שינוי MX/SPF/DKIM), הרצת `pnpm audit:seo --expect-indexable`, אימות קליטת אירועי `Sentry` תקינים בפרודקשן, מחיקת Dump מקומי עם שאריות PII + **שליחת אישור ביעור כתוב ללקוח**, ולוגר `404` ל-30 ימים.
   - [ ] **הרצה חד-פעמית של פלאגין `Why Won't AI` לאחר העלייה לאוויר** (`ALLOW_INDEXING=true`): בדיקה מה `GPTBot`, `ClaudeBot` ו-`PerplexityBot` מקבלים בפועל מ-`/robots.txt` ומהעמודים הראשיים ואימות מדיניות בוטי AI — ולאחר מכן כיבוי/הסרה של הפלאגין.

## שלב ב׳ / תוספות עתידיות (Add-ons)
- **אוטומציית `MuchiCard` מלאה (`Grow Light API + Webhooks` + הפקה אוטומטית בשרת):** חיבור `Grow Light API` (`CreatePaymentProcess` / `CreatePaymentLink`) עם `pageField` prefill מלא ו-`cField1` למניעת מילוי כפול, קליטת `Webhook (ApproveTransaction)` מאומת עם אכיפת `unique: true` על `growTransactionId` לסימון תשלום אוטומטי ללא הצלבה ידנית, הנפקה ושליחה אוטומטית של כרטיס ה-VIP בשרת במייל (`Resend`) לאחר אישור סלפי, ואופציה למספר חבר ייחודי ו-`QR Code` לאימות מול עסקים (עדיין עובד אופליין בגלריה).
- **`Live Preview` חי צמוד למסך העריכה במובייל (`390px`)** (`RefreshRouteOnSave` או `useLivePreview` + הקלה ממוקדת של `frame-ancestors 'self'` על נתיבי ה-frontend בלבד, מעבר ל-`admin.preview` שכלול בשלב א׳).
- כלי "סל חיסכון אישי" אינטראקטיבי במוצ׳יקארד.
- מודול ניהול "שותפים, באנרים וחסויות" דינמי ב-`/admin` (כולל הזרקה עונתית).
- אינדקס קבוצות וואטסאפ מסונן לפי מדינה ונושא (לאחר קבלת קישורים אמיתיים).
- מפת יבשת SVG אינטראקטיבית ומפות מסלול לשאר המדינות.
- פיצול עמודי השוואה ייעודיים ל-SEO (`/insurance`, `/esim`, `/max`) בהתאם לנתוני `GSC`.
