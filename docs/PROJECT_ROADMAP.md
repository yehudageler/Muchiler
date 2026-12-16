# תוכנית אב — פרויקט מוצ׳ילר (`Muchiler`)

**סטטוס נוכחי:** `POC v4.5` הושלם וחי ציבורית ב-[https://muchiler.vercel.app](https://muchiler.vercel.app) (שפת Stitch + שדרוג עריכתי רוחבי + מחשבון XE דו-כיווני + 3 סבבי ביקורת אבטחה/יציבות/SEO עם `0` שגיאות). היסטוריית שלבים מלאה שמורה ב-[`docs/CHANGELOG.md`](./CHANGELOG.md).

## השלבים הבאים (Pre-Launch & Production)

1. **תשתית Vercel Production:**
   - [ ] שדרוג לתוכנית **Vercel Pro** לפני עלייה מסחרית (תוכנית Hobby אסורה לשימוש מסחרי).
2. **Supabase Production + Payload CMS v3** *(פירוט טכני מלא ב-[`docs/CMS_ARCHITECTURE.md`](./CMS_ARCHITECTURE.md))*:
   - [ ] הקמת `Supabase Pro` (`PostgreSQL` Pooler + מיגרציות `pnpm payload migrate` ללא `push: true`), סגירת `PostgREST` / אכיפת `RLS` מלאה.
   - [ ] הקמת דלי ציבורי `media` (דחיסה חד-פעמית ל-`WebP` בגדלים `400/800/1600px` ב-`sharp`, הגשה ישירה מה-CDN ומעבר ל-`images: { unoptimized: true }` ב-`next.config.ts`) + דלי פרטי `private-selfies` (`admin`-only + ניקוי לפי תיקון 13).
   - [ ] התקנת `Payload CMS v3` (`src/app/(payload)/`, `/api/cms`, העברת האתר ל-`src/app/(frontend)/`, החרגה ב-`src/proxy.ts`, עברית RTL, עורך `Lexical`, הרשאות `admin`/`editor`, ו-`afterChange` -> `revalidateContent()`), וחיבור `src/lib/data/index.ts` ל-Payload Local API עם `ISR` + `CACHE_TAGS`.
3. **הסבת תוכן מ-Joomla / K2 (ללא הזיות AI)** *(פירוט ב-[`docs/MIGRATION_RUNBOOK.md`](./MIGRATION_RUNBOOK.md))*:
   - [ ] ניקוי HTML ושמירת טקסט מקורי כ-Source of Truth לכל 27 המדינות והמאמרים + פירוק 800+ עסקי מוצ׳יקארד (כולל `מסעדות` ו-`legacyId` ייחודי למיגרציה אידמפוטנטית). בעריכת טקסטים: מצב `Fact-Lock` + תצוגת `Diff` לאישור אנושי.
4. **הרשמת `MuchiCard` בפרודקשן:**
   - [ ] חיבור `MuchicardSignupModal` ל-Server Action השומר ב-`muchicard-applications` ומעלה סלפי ל-`private-selfies` -> הפניה ללינק התשלום של `Grow` (`pay.grow.link/...`, ללא שמירת אשראי).
5. **פרוטוקול SEO ו-Cutover** *(פירוט ב-[`docs/MIGRATION_RUNBOOK.md`](./MIGRATION_RUNBOOK.md))*:
   - [ ] זחילה מלאה + ייצוא `GSC`, תבנית תתי-מאמרים (`/countries/[slug]/[topic]`) בשיטת `Hub & Spoke`, וייבוא כל הכתובות ההיסטוריות ל-`src/data/redirects.json`.
   - [ ] הרצת `pnpm audit:seo --expect-indexable` על 100% מ-`redirects.json` (`0` שגיאות `404` / שרשראות) לאישור (`Sign-off`) לפני החלפת DNS.
   - [ ] הגדרות Production ב-Vercel: `NEXT_PUBLIC_SITE_URL` לדומיין הקנוני, `ALLOW_INDEXING=true` בפרודקשן בלבד, הפעלת **Vercel Firewall Bot Protection**, ו-**כיבוי/הסרת `NEXT_PUBLIC_CLARITY_ID` (ו-`PocAnalytics.tsx`)** לתאימות לתיקון 13.
   - [ ] אופציונלי: `CollectionPage` + `BreadcrumbList` ל-`/countries` ו-`/tools`; `2–3` שעות Security Review על `Supabase RLS` ו-`private-selfies`; לוגר `404` ל-30 הימים הראשונים.
6. **אנליטיקס והמרות (GA4 / GTM + UTMs):**
   - [ ] בדיקת `/component/banners/click/*`, חיבור חשבון GA4/GTM הקיים של מוצ׳ילר, מעקב אירועים (וואטסאפ, קופונים, שותפים, הרשמת מוצ׳יקארד) ותיוג `UTM`.
7. **ניקיון קוד וסקייל (לפני 800+ עסקים):**
   - [ ] פיצול 3 קבצי הקליינט הגדולים (`MuchicardExplorer.tsx`, `AdminDashboardClient.tsx`, `MuchicardSignupModal.tsx`).
   - [ ] עדכון מדיניות בוטי אימון AI ב-`src/app/robots.ts` לפי החלטת הבעלים ואיש ה-SEO.

## שלב ב׳ / תוספות עתידיות (Add-ons)
- `Grow Light API + Webhooks (ApproveTransaction)` + הנפקת כרטיס VIP אוטומטית במייל (`Resend`).
- כלי "סל חיסכון אישי" אינטראקטיבי במוצ׳יקארד.
- מודול ניהול "שותפים, באנרים וחסויות" דינמי ב-`/admin` (כולל הזרקה עונתית).
- אינדקס קבוצות וואטסאפ מסונן לפי מדינה ונושא (לאחר קבלת קישורים אמיתיים).
- מפת יבשת SVG אינטראקטיבית.
- פיצול עמודי השוואה ייעודיים ל-SEO (`/insurance`, `/esim`, `/max`) בהתאם לנתוני `GSC`.
