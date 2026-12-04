# Muchiler (`muchiler.co.il`) — Next.js Platform & POC

פלטפורמת המובייל והדסקטופ החדשה של **מוצ׳ילר** — פורטל התרמילאים המוביל בישראל לדרום ומרכז אמריקה (בנוי ב-`Next.js App Router`, `TypeScript` ו-`Tailwind CSS`).

## פקודות עבודה (`pnpm`)

```bash
pnpm dev          # הרצת שרת פיתוח מקומי (http://localhost:3000)
pnpm build        # בניית פרודקשן ובדיקת TypeScript/Routes
pnpm start        # הרצת שרת פרודקשן מקומי לאחר build
pnpm audit:local  # ביקורת SEO, SSR, כותרות, תמונות והפניות 301 מול localhost:3000
pnpm audit:seo    # הרצת ביקורת ה-SEO מול כתובת הפרודקשן/ה-POC החיה
```

## משתני סביבה (Environment Variables)

| משתנה | ייעוד | ברירת מחדל / הערות |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | דומיין קנוני ל-`canonical`, `og:image`, `sitemap.xml`, `robots.txt` ו-`JSON-LD` | נופל ל-`VERCEL_PROJECT_PRODUCTION_URL` או `https://muchiler.vercel.app` |
| `ALLOW_INDEXING` | פתיחת אינדוקס בגוגל (`robots.txt`, מטא רובוטים ו-`X-Robots-Tag`) | מוגדר כ-`false` (`noindex`) כברירת מחדל בסביבות POC/Staging; להדליק ל-`true` בפרודקשן בלבד |
| `REVALIDATE_SECRET` | טוקן סודי לאימות בקשות `POST /api/revalidate` לרענון Cache (`ISR`) | חובה להגדיר בסביבת פרודקשן לשימוש מול `/admin` או Webhooks |

## תיעוד ונהלי עבודה

- [AGENTS.md](./AGENTS.md) — חוקי הארכיטקטורה, ה-SEO/SSR והנתונים.
- [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) — שפה ויזואלית נעולה, טוקנים, טיפוגרפיה וחוקי ברזל.
- [docs/PROJECT_ROADMAP.md](./docs/PROJECT_ROADMAP.md) — מעקב שלבים והתקדמות הפרויקט.
- [docs/MEETING_PLAYBOOK.md](./docs/MEETING_PLAYBOOK.md) — תסריט הדגמה וגבולות גזרה לפגישה.
