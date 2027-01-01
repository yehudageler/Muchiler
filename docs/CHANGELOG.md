# יומן שינויים היסטורי — פרויקט מוצ׳ילר (`Muchiler`)

מסמך זה מתעד את פירוט העבודה ההיסטורית שהושלמה בשלב ה-POC (`POC v4.7`: Stages 1–4.20 + Stage 3 Stitch + Editorial Anti-AI Polish + Desktop & Mobile UX/UI 3-Wave Audits). למצב הנוכחי ולשלבים הבאים, ראו `docs/PROJECT_ROADMAP.md`.

## POC v4.7 — ביקורת מובייל (390px) וליטוש ב-3 פעימות (`2027-01-01`)
- [x] **פעימה 1 (P0 — מפת פרו, מסנני מוצ׳יקארד, עוגנים, Bidi ואמון במספרים):**
  - תיקון `scroll-margin-top` (`--header-h`, `--tabs-h`) ו-`rootMargin` ב-`StickySectionTabs`; תיקון רווח `"10% הנחה"` ב-`MuchiBus` ובידוד `₪` מחוץ ל-`<Bdi>` (`bdi.tsx` ורכיבי המחיר).
  - בנייה מחדש של אזור הסינון במובייל ב-`MuchicardCountryClient.tsx` (2 שורות דביקות, `CityPickerSheet` נגלל, העברת באנר ההצטרפות אחרי הכרטיס ה-3 והגדלת פילטרים ל-`44px`).
  - שדרוג `PeruRouteMap.tsx` במובייל (`max-h-[42svh]`, אזורי מגע `r=20`, זום דינמי ב-`viewBox`, סינון תוויות סקירה ורצועת צ׳יפי תחנות `44px` מיד מתחת למפה).
  - יישור מספרי ההטבות מול `"הרשימה באתר בקרוב"` ב-`/`, `/countries` ו-`/muchicard` (`מעל X במועדון`, כרטיס פרו ברוחב מלא והערת הסבר אחידה במובייל).
- [x] **פעימה 2 (P1 — דף הבית, מחשבון, חיפוש, אזהרות, קריאות פרו ויעדי מגע `44px`):**
  - צמצום גובה ה-Hero בדף הבית במובייל והצגת 2 מבזקים קומפקטיים; הדגשת שדה הסכום ב-`CurrencyCalculator.tsx` עם סימון אוטומטי בפוקוס וכפתור החלפה `44px`.
  - התאמת `SearchOverlay.tsx` למקלדת מובייל (`visualViewport`), קיצור placeholder לשורה אחת ושורת צ׳יפים פופולריים נגללת; מעבר מדריכי ההכנה לתצוגת שורה אופקית במובייל (`PhotoCard` `mobileHorizontal`).
  - פיצול אזהרת צ׳ילה לשני כרטיסים קריטיים (`warn-cl-1`, `warn-cl-idf`) והעלאת מסנן המדינות לראש `#warnings` ב-`WarningsListClient.tsx`; פיצול `who-is-peru` + `splitLongBodyParagraphs` והעברת פס ההתקדמות לקצה העליון ב-`PeruGuideInteractive.tsx`.
  - הרחבת יעדי לחיצה ל-`44px` במובייל ב-`SiteHeader`, `MobileMenuDrawer`, `SiteFooter`, `CouponCopyButton`, `/tools`, `CountriesDirectoryClient`, `PageHeader` ו-`BusinessDetailSheet` (כולל שורת קופון לחיצה מלאה ו-fallback ל-`execCommand`).
- [x] **פעימה 3 (P2 — אטימות, safe-area, סדר מבזקים, נרמול גרש ו-CTA דביק ב-`/muchicard`):**
  - העלאת אטימות `SiteHeader`, `BottomNav` וסרגל מדריך פרו ל-`bg-background/[0.98] backdrop-blur-md`, והוספת `pb-[calc(5.5rem+env(safe-area-inset-bottom))]` ב-`SiteFooter.tsx`.
  - פרישת כרטיס מדינה יתום אחרון לרוחב מלא במובייל (`col-span-2 md:col-span-1`, `aspect-[16/9]`) ועדכון `"עוד X יעדים"` ב-`CountriesDirectoryClient.tsx`.
  - מיון `HOT_UPDATES_DATA` מהחדש לישן ואיחוד תאריכים עבריים (`formatHebrewUpdateDate`) בדף הבית, בקהילה ובחיפוש; הוספת `homeSummary` קצר ל-`Max` והבהרת הקשר בין `PassportCard` ל-`Safe4You` + הרחבת יעדי `PartnerDetailSheet`.
  - הוספת `normalizeSearchText` (`utils.ts`) לנרמול גרש/גרשיים בחיפושי `/countries`, `/api/muchicard` ו-`/muchicard/[country]`, והוספת פס הצטרפות דביק במובייל/טאבלט ב-`MuchicardHubClient.tsx` אחרי יציאת ה-Hero מהמסך.

## POC v4.6 — סבב ביקורת UX/UI חיצונית וליטוש דסקטופ ב-3 פעימות (`2026-12-30`)
- [x] **פעימה 1 (טיפוגרפיה מערכתית, דף הבית, הדר, שירותים וחיפוש):**
  - הכהיית `--muted-foreground` ל-`#47515e` ו-`--nature-muted` ל-`#3d5448`, הגדרת רצפת `14px` (`--text-meta`) למטא-דאטה ותוויות, והוספת `.hero-scrim` / `.image-scrim` מאחורי טקסט על תמונות (`globals.css`, `page-header.tsx`).
  - הסתרת כפתור החיפוש בהדר בדף הבית כל עוד ההירו גלוי (`SiteHeader.tsx`), שבירת כותרת ההירו לשתי שורות, איחוד ניסוח `"27 יעדים"` רוחבי, חילוץ `FeaturedCountryCard` אחיד לפרו בין `/` ו-`/countries`, צביעת כרטיסי `"בקרוב"` באפור ניטרלי, איחוד תאריכים ותגיות ברצועת `"עדכונים מהשטח"`, והחלפת התמונה הכפולה ב-`MuchicardHubClient` בתמונת התרמילאי (`guide-gear-safety.webp`).
  - איחוד עיצוב 4 כרטיסי השירות בדף הבית (`HomeServicesSection.tsx`), תיקון `BIDI_TOKEN_RE` ב-`bdi.tsx` (`180°`, `MuchiBus -`), הפיכת ברירת המחדל ב-`CurrencyCalculator.tsx` ל-`PEN -> ILS`, ושדרוג כותרות תוצאות החיפוש ל-2 שורות ללא תגיות כפולות (`SearchOverlay.tsx`).
- [x] **פעימה 2 (מדריך פרו ועמודי מוצ׳יקארד — ללא נגיעה ב-`peru-guide-verbatim.ts`):**
  - ביטול `line-clamp-2` בכרטיס העובדות (`page-header.tsx`), החלפת אייקון `ExternalLink` בחץ פנימי (`ChevronLeft`) לקישורי `muchiler.co.il` פנימיים (`photo-card.tsx`), קיצור הסיידבר ה-sticky במדריך פרו ל-`411px` עם שתי שורות קומפקטיות לוואטסאפ ולהטבות, תיקון `scroll-spy` (`rAF` + `IntersectionObserver`), שיפור קריאות ב-CSS (`max-w-[68ch]`, `16px-17px`, `leading-[1.75]`), הוצאת קישורי Markdown מכותרות אקורדיון הערים אל תוך הפאנל הפתוח, והגדלת תוויות הערים ב-`PeruRouteMap.tsx`.
  - הסרת המילה `"VIP"` לטובת ניסוח מוצ׳ילרי ודוגמת חיסכון בשקלים, העלאת `"למה בכלל מוצ׳יקארד?"` מעל רשימת המדינות, סידור מחדש של ה-FAQ (כולל JSON-LD: `"איך מממשים?"` ראשונה, שאלת העסקים אחרונה), המרת `"מענה בעברית"` ל-`role="switch"` אמיתי, וליטוש `MuchicardSignupModal.tsx` (שמירת סלפי בשלב 1, stepper פסיבי, `"תשלום מאובטח"` במקום `"Grow"`, כפתור `"לתשלום ₪149"`).
- [x] **פעימה 3 (השלמות מביקורת נוספת ותיקוני QA חיים):**
  - הסרת כל המקפים הארוכים/בינוניים (`—`, `–`) מטקסטים גלויים וניסוח חיסכון טבעי למוצ׳יקארד; תיקון הרווח בתגית `"קרנבל 2027"` (`inline-block` מעל `renderBidiText` ב-`page.tsx`, `community/page.tsx`, `SearchOverlay.tsx`).
  - סידור RTL מלא ב-`CurrencyCalculator.tsx` (בחירת מטבע בימין, סכום ותוצאה מוגדלת בשמאל), ניקוי שורת הוויזה בפרו (`30-90 יום בכניסה ללא עלות` + `"נדרש כרטיס יציאה"` בטקסט רגיל ללא קישור FlyOut שבור), והבלטת `"עודכן לאחרונה"` בראש מדריכי המדינה גם במובייל.
  - פתרון באג הגלילה בסיידבר הדסקטופ ב-`MuchicardCountryClient.tsx` (צ׳יפי עיר אופקיים מעל התוצאות גם בדסקטופ + התאמה מלאה לגובה המסך ב-`scrollY=0`), הוספת שורת פילטרים פעילים + `"נקה הכל"`, הגדלת הלוגו בהדר ב-~20% + `aria-current="page"` Active state, השלמת כל `27/27` דגלי ה-SVG ב-`country-flag.tsx`, ואימות ניווט מקלדת/`focus-visible` ב-`SearchOverlay.tsx`.

## ביקורת יכולות Payload CMS v3 ויישור חומרי הפגישה (`2026-12-26`)
- [x] **ביקורת טכנית וארכיטקטונית (`docs/CMS_ARCHITECTURE.md` כמקור אמת יחיד):** נעילת גרסת `Payload CMS v3` ל-`v3.97.0+`, הפרדה לשני מופעי `s3Storage()` נפרדים (`media` ציבורי מול `private-selfies` עם `clientUploads: false` חובה לשמירת ניקוי `EXIF/GPS`), נעילת `users.access.unlock: isAdmin`, החלפת `afterRead` בנתיב הורדת סלפי מאומת (`/api/admin/selfie/[id]` + `audit-logs` + Signed URL), `Vercel Cron` למחיקה כפולה, הרצת `src/lib/search/engine.ts` בצד השרת ב-`/api/search?q=...`, הוספת `trash: true`, `lastVerifiedAt`, `expiresAt`, `privacyConsentAt`, `embassy`, ושדות חנויות ציוד בישראל (`/muchicard/israel`), ואישור `Google My Maps` (`/maps/d/embed`) ב-`frame-src`.
- [x] **יישור חומרי הדגמה והפגישה (`MEETING_PLAYBOOK.md`, `PROJECT_ROADMAP.md`, `Muchiler_Admin_Preview.html`, PDFs):** הבהרת גבול גזרה אחיד — תצוגה מקדימה בלחיצה (`admin.preview`) + כרטיס עסק חי בטופס מוצ׳יקארד בשלב א׳, ו-`Live Preview` צמוד למסך העריכה כ-Add-on בשלב ב׳; הסרת הבטחות יתר ב-`Muchiler_Admin_Preview.html` (סטטוס `Grow` ידני בשלב א׳, 10 גרסאות אחרונות + סל מחזור, רענון תוך שניות, שמות קבצים תקניים) והסרת הבטחת Publishing Workflows של Enterprise.

## POC v4.5 — שדרוג עריכתי רוחבי, מחשבון XE דו-כיווני וגמילה מ-"Card-itis" (`2026-12-16`)
- [x] **משטח חם ומסגרות מעודנות (`globals.css`, `docs/DESIGN_SYSTEM.md`):** החלפת `--surface` מ-`#eaf2f8` לאבן חמה (`#f6f5f1`) ו-`--border-card` ל-`#e4e0d6`, ותיעוד כללי ה-Editorial Restraint (Bento מאוחד, רשימות פתוחות עם עוגן ויזואלי, hover נקי על כותרת+חץ, ושמירת VIP נייבי+זהב למוצ׳יקארד בלבד).
- [x] **עמוד הבית (`HomeServicesSection.tsx`, `PartnerBrandMark.tsx`, `CouponCopyButton.tsx`):** איחוד 4 שירותי הדגל לגריד Bento אחד (`gap-px`) בגובה זהה למחשבון, הסרת הכפתור התחתון הכפול, קליקאביליות מלאה לתאים עם hover נקי, איזון ויזואלי בלוגואי `MuchiBus` ו-`רופא 24/7` (ללא כפילות `24/7`), ונעילת רוחב `inline-grid` ב-`CouponCopyButton` למניעת קפיצת רוחב (`0px` layout shift) בלחיצה.
- [x] **מחשבון מט״ח בסגנון XE (`CurrencyCalculator.tsx`):** שדרוג לממיר צולב חופשי בין כל שני מטבעות (כולל `USD → PEN/ARS/BRL` ללא API נוסף), פריסה בהירה מהודקת עם מספרים גדולים, בוחר מטבע מותאם (`role="listbox"`) עם דגלי SVG חדים וניווט מקלדת, והחלפה אוטומטית בבחירת מטבע זהה.
- [x] **עמודי הפנים (`/tools`, `/community`, `/about`):**
  - `/tools`: איחוד כרטיסי הדגל ל-Bento, פתיחת `AiryToolRow` לרשימה עריכתית נקייה (שחרור המעוך של `Muchiler eSIM`), יישור המחשבון הדביק (`lg:mt-[85px]`), ניקוי כפילות `24/7`, והידוק שורת `MuchiBus` + קופון.
  - `/community`: ראש עמוד חם עם `.live-dot-pulse`, ערוצי וואטסאפ ופייסבוק זה לצד זה בגובה אחיד, וגריד מבזקים `2×2` רוחבי עם `<CountryFlag>` ותגיות סמנטיות עדינות.
  - `/about`: המרת 3 כרטיסיות האמון לפס טיפוגרפי (`0%`, `100%`, `15+`), והמרת `#contact` לרשימה עריכתית פתוחה עם תגיות אייקון עדינות ותוויות פעולה ברורות מול באנר מוצ׳יקארד.
- [x] **תהליכי עבודה (`AGENTS.md`):** הוספת תזכורת קצרה לעדכון `docs/CHANGELOG.md` בסיום מיילסטון משמעותי.

## POC v4.4 — Stage 3 (Stitch 3A + 3B + 3C), ביקורות איכות, חיפוש ו-Motion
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
  - עמוד פרו (`/countries/peru`): הוספת גריד ויזואלי של 4 מדריכי עוגן (`קוסקו והעמק הקדוש`, `הווארז והסנטה קרוז`, `לימה ומירהפלורס`, `וואקאצ׳ינה וארקיפה`) בראש העמוד עם 4 תמונות WebP ייעודיות (`public/images/peru-*.webp`) + שיבוץ שאר המדריכים הספציפיים של פרו (`src/data/peru-sub-guides.ts`) בתוך הפרקים המתאימים (`01`, `02`, `04`).
  - אינדקס המדינות (`/countries`): כותרת קומפקטית בשורה אחת, סרגל דביק עם טאבים בעלי קו תחתון כחול (`הכל`, `דרום אמריקה`, `מרכז אמריקה`) וחיפוש יחיד שאינו כפול להדר, כרטיס פרו גלוי במלואו מעל הקפל במובייל, גריד תמונות ב-2 עמודות ליעדים המרכזיים, ובנד `#eaf2f8` של כרטיסי דגל ב-2 עמודות ל-21 היעדים הנוספים.
  - שירותים לדרך (`/tools`): כותרת קומפקטית, סרגל טאבים דביק עם ScrollSpy (`StickySectionTabs`), כרטיסי Stitch נקיים ללא כפילות טקסט או הערות פיתוח עם יישור כפתורים אחיד, תיקון גלילה אופקית ב-`CurrencyCalculator`, ושורות Booking ו-Entrada מחולקות על משטח עדין.
  - קהילה ומדריכים (`/community`): כותרת קומפקטית, 5 טאבי ScrollSpy קצרים ללא חיתוך במובייל (`קהילה · מבזקים · מדריכים · אזהרות · צור קשר`), כרטיסי וואטסאפ ופייסבוק סימטריים, מבזקים על `#eaf2f8`, מדריכים ב-`PhotoCard`, ואזהרות/דיס-המלצות ב-`InfoCard` 3 רמות עם הרחבה הדרגתית (`WarningsListClient`).
- [x] **ביקורת והקשחת אבטחת מידע (שלב 1):** מניעת Open Redirect והסרת כלל מת ב-`src/proxy.ts`; הוספת Security Headers, CSP (כולל תאימות ל-Clarity ו-`blob:`/`data:` לקנבס הסלפי) ו-`X-Robots-Tag` ב-`next.config.ts`; ניקוי אחיד ל-JSON-LD (`serializeJsonLd`); חסימת `/design-lab` בפרודקשן; הגבלת אורך שאילתה ו-`Cache-Control` ב-`/api/muchicard`; ואימות סוג ומשקל קובץ (`JPG/PNG/WebP`, עד `5MB`) בהעלאת סלפי ב-`MuchicardSignupModal`.
- [x] **ביקורת יציבות, ארכיטקטורה ולוגיקה (שלב 2):** הוספת `error.tsx` ו-`global-error.tsx` בעברית; מניעת ניפוח `unstable_cache` ל-slugs שגויים ב-`src/lib/data/index.ts`; תיקון מרוץ בקשות ושגיאות רשת בחיפוש ב-`MuchicardHubClient`; תפיסת שגיאות ייצוא PNG ב-`MuchicardSignupModal`; חסימת ערכים שליליים ב-`CurrencyCalculator`; וסגירה אוטומטית של `SearchOverlay` במעבר דפים ב-`SearchProvider`.
- [x] **ביקורת ביצועים, תמונות, SEO וניקיון (שלב 3):** פתרון שגיאת ה-ESLint האחרונה ב-`MuchicardCountryClient` (`0` שגיאות בכל הפרויקט); קיבוע `SITE_LAST_MODIFIED` ב-`sitemap.ts`; השלמת מטא-דאטה `OpenGraph` ו-`Twitter` ב-`layout.tsx` ובעמודי המדינות ומוצ׳יקארד; הוספת `fetchPriority="high"` ל-Hero ב-`PageHeader` והמרת תמונות העסקים ב-`BusinessBenefitCard` וב-`BusinessDetailSheet` ל-`next/image`; וחסימת `/design-lab` ב-`robots.ts`.
- [x] **מנוע חיפוש עברי ושפת Motion מערכתית:** העברת אינדקס החיפוש (`getQuickSearchIndex`) מתוך `layout.tsx` ו-`page.tsx` לטעינה לפי דרישה (`/api/search`), איחוד ל-`SearchOverlay` + `SearchProvider` ומנוע חיפוש עברי חכם (`src/lib/search/engine.ts`); אנימציות `@starting-style` + `closeDialogSmoothly` ל-`NativeDialog`/`BusinessDetailSheet`, אינדיקטורים מחליקים ב-RTL (`StickySectionTabs`, `BottomNav`), `CopyFeedbackIcon`, Hero Parallax (`md+`), פעימת `"חי מהשטח"`, הברקת `Gold Sheen` וציור מסלול ב-`PeruRouteMap`.

## POC v4.1 (Stage 4.15–4.20 הושלמו)
- [x] **שדרוג ואיחוד שפה עיצובית רוחבית (Stage 4.20):** החלפת הבז׳ הישן למשטח תכלת-אפור נקי בכל האתר; אחידות כותרות לבנות בעמודי תוכן (`bg-background`) ו-VIP כהה ל-`/muchicard` ולפוטר הגלובלי; פוטר כהה (`bg-vip-surface`) עם פלטת לוגו נקייה; באנר וואטסאפ מלא (`bg-nature`), אנטומיית כרטיסיית גג מובנית + תיקון Bidi ל-`#warnings`, וכרטיסיות צילום ללא מסגרת ל-`#guides` ב-`/community`.
- [x] **מפת מסלולים אינטראקטיבית לפרו (Stage 4.19):** הוספת רכיב מפת SVG וקטורית (`PeruRouteMap` + `src/data/peru-map.ts` וטיפוסים גנריים ב-`CountryMapData`) בראש פרק 02 בעמוד `/countries/peru`, עם סינון לפי 3 מסלולים (`המסלול המרכזי`, `צפון פרו`, `האמזונס`) וקפיצה אוטומטית ליעד במדריך.
- [x] **הטמעת לוגואי שותפים וליטוש מגזיני (Stage 4.18):** שמירת לוגואי שותפים ב-`public/logos/` עם `PartnerBrandMark`; הסתרה וחשיפה של חיפוש ההדר בדף הבית לפי `IntersectionObserver`; עידון מגזיני של כרטיסיות הדגל ב-`/tools`; וניקוי רוחבי של `ExternalLink` לטובת חצי `←` נקיים.
- [x] **סבב ליטוש היררכיה וטיפוגרפיה (Stage 4.17):** דיאטת תגיות רוחבית, באנר טיפוגרפי נקי (`bg-vip-surface`) ל-21 המדינות ללא תמונה ייעודית, הסרת פירורי לחם מ-`/muchicard`, כפתור ראשי יחיד לכל אזור, תיקון אנימציית תיבת החיפוש, ורצפת `14px` (`text-sm`) לתיאורי כרטיסים.
- [x] **סבב ליטוש UX/UI ותוכן (Stage 4.16):** העברת אזהרות ודיס-המלצות ל-`/community#warnings`, איחוד הדר מוצ׳יקארד ל-`bg-vip-surface`, תיקון גלילת `:target`, איחוד FAQ ו-`FAQPage` JSON-LD למקור אמת אחד, ואחידות כפתורי `"הצטרפות למוצ׳יקארד"`.
- [x] **Stage 4.15:** איחוד ניווט 4 עמודי תווך ב-`src/data/navigation.ts`, עמוד `/community` עצמאי, מיקוד `/tools`, דף בית מהודק, סרגל תחתון בן 4 טאבים ישירים ומגירת המבורגר בהדר.

## POC v4 מלוטש (Stage 1–4.14 הושלמו)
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
- [x] **Stage 4.15 — שדרוג ארכיטקטורת UX, ניווט 4 עמודי תווך, עמוד `/community` ודף הבית (`2026-12-06`):**
  - [x] **מקור אמת יחיד לניווט (`src/data/navigation.ts`):** איחוד מ-5 ל-4 עמודי תווך (`מדינות | שירותים לדרך | קבוצות ומדריכים | מוצ׳יקארד`) ב-`SiteHeader`, `MobileMenuDrawer`, `BottomNav` ובפוטר `4` עמודות ב-`layout.tsx`, והסרת לוגיקת מעקב ה-`hash` מ-`SiteHeader`.
  - [x] **שדרוג ניווט מובייל:** לוגו בימין (`inline-start`), המבורגר בשמאל העליון (`inline-end`) וחיפוש מימינו ב-`SiteHeader`; פתיחת `MobileMenuDrawer` משמאל (`end-0`) עם כפתור VIP דביק בתחתית ורינדור מותנה (`0` תגיות `<h2>` לפני `<h1>`); ו-`BottomNav` בן 4 טאבים ישירים (`מדינות | שירותים | קהילה | מוצ׳יקארד`) ללא טאב "ראשי".
  - [x] **פיצול `/community` ומיקוד `/tools`:** הקמת `src/app/community/page.tsx` (`SSR` + `JSON-LD` + ערוץ וואטסאפ, פייסבוק, מבזקי שטח, 4 מדריכים כלליים וצור קשר), מיקוד `src/app/tools/page.tsx` בשירותים/קופונים/מחשבון מט״ח (3 עוגנים גלויים גם במובייל ותיקון כפילות הודעת `muchiler.co.il`), ועדכון כל הקישורים וההפניות (`countries/[slug]`, `privacy`, `accessibility`, `proxy.ts`, `redirects.json`, `getQuickSearchIndex`, `sitemap.ts`, `audit-site.mjs`).
  - [x] **דף הבית החדש (`src/app/page.tsx`):** הירו מינימליסטי מהודק (ללא פס הגלולות/סמכות), פס מבזקי שטח אולטרה-קומפקטי (`עדכונים מהשטח` -> `/community`), מדינות, כרטיס מוצ׳יקארד VIP מהודק במובייל, ו-4 כרטיסי שותפי דגל (`ביטוח`, `Max 1%`, `MuchiBus`, `רופא 24/7`) לצד `CurrencyCalculator` וכפתור ברור ל-`/tools`.
- [x] **Stage 4.16 — הקשחת תהליך ההרשמה והארכת התוקף במוצ׳יקארד (`2026-12-26`):**
  - [x] **הסרת מחולל כרטיסים בצד לקוח:** מחיקת `src/lib/vip-card-canvas.ts` (`downloadVipCardPng()`), הסרת חותמת `✓ VERIFIED` ומספר החבר המקודד קשיח `MC-2026-4812`.
  - [x] **מסך אישור נקי (`MuchicardSignupModal.tsx`):** שלב 3 מציג סיכום בקשה, צ׳קליסט `"מה קורה עכשיו?"` והערת `POC` מפורשת כשאין קישור `Grow` חי מוגדר (ללא כרטיס מדומה וללא הורדת PNG).
  - [x] **חובת סלפי בהרשמה חדשה:** העלאת סלפי נאכפת כשדה חובה בשלב 1, תוך שמירה על מילוי הדגמה נוח ב-POC והשארת צ׳קבוקס הסכמת תיקון 13 לא מסומן מראש.
  - [x] **יישור הארכת תוקף מול `muchiler.co.il/extend.html`:** עדכון `mode="renew"` (כולל `NEXT_PUBLIC_GROW_RENEW_URL`) ושאלת ה-FAQ החמישית ב-`src/data/muchicard.ts` לעלות של `15 ₪` לחודש (מינימום `30 ₪`, לכרטיס בתוקף בלבד, פעם אחת בלבד, אימייל ההרשמה המקורי וללא סלפי חדש).

