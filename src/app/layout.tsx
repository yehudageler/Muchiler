import type { Metadata, Viewport } from "next";
import { Heebo, Rubik } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { MotionProvider } from "@/components/motion/MotionPrimitives";
import { SearchProvider } from "@/components/search/SearchProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BottomNav } from "@/components/layout/BottomNav";

const heebo = Heebo({
  variable: "--font-heebo",
  weight: ["400", "500", "700"],
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const rubik = Rubik({
  variable: "--font-rubik",
  weight: ["700", "800"],
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const ALLOW_INDEXING = process.env.ALLOW_INDEXING === "true";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e5a8a",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: ALLOW_INDEXING
    ? { index: true, follow: true }
    : {
        index: false,
        follow: false,
        googleBot: { index: false, follow: false },
      },
  title: {
    default: "מוצ׳ילר | המדריך המלא לדרום ומרכז אמריקה ומועדון מוצ׳יקארד",
    template: "%s | מוצ׳ילר",
  },
  description:
    "פורטל התרמילאים המוביל בישראל לדרום ומרכז אמריקה: מדריכי מדינות מקיפים, אינדקס 800+ הנחות מוצ׳יקארד, אוטובוסים (MuchiBus), אטרקציות (Entrada) וקהילות וואטסאפ.",
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "מוצ׳ילר — דרום ומרכז אמריקה",
    title: "מוצ׳ילר | המדריך המלא לדרום ומרכז אמריקה ומועדון מוצ׳יקארד",
    description:
      "מדריכי עומק ל-27 מדינות, אינדקס חכם ל-800+ הטבות ואזהרות בטיחות, הזמנת אוטובוסים ואטרקציות בעברית.",
  },
};

const FOOTER_PILLARS = [
  {
    title: "מדינות",
    links: [
      { href: "/countries/peru", label: "פרו" },
      { href: "/countries/brazil", label: "ברזיל" },
      { href: "/countries/argentina", label: "ארגנטינה" },
      { href: "/countries/colombia", label: "קולומביה" },
      { href: "/countries/mexico", label: "מקסיקו" },
      { href: "/countries/nicaragua", label: "ניקרגואה" },
      { href: "/countries", label: "לכל 27 המדינות" },
    ],
  },
  {
    title: "מוצ׳יקארד",
    links: [
      { href: "/muchicard", label: "כל ההנחות" },
      { href: "/muchicard/peru", label: "פרו" },
      { href: "/muchicard/brazil", label: "ברזיל" },
      { href: "/muchicard/argentina", label: "ארגנטינה" },
      { href: "/muchicard/colombia", label: "קולומביה" },
      { href: "/muchicard?renew=1", label: "הארכת תוקף" },
    ],
  },
  {
    title: "לפני הטיסה",
    links: [
      { href: "/tools#travel-insurance", label: "ביטוח נסיעות" },
      { href: "/tools#max-card", label: "Max 1%" },
      { href: "/tools#flyout", label: "FlyOut" },
      { href: "/tools#esim", label: "eSIM" },
      { href: "/tools#magnus", label: "Magnus" },
    ],
  },
  {
    title: "בשטח",
    links: [
      { href: "/tools#muchibus", label: "MuchiBus" },
      { href: "/tools#booking", label: "Booking & Entrada" },
      { href: "/tools#doctor-insurance", label: "רופא עד ההוסטל" },
      { href: "/tools#currency-calculator", label: "מחשבון מט״ח" },
    ],
  },
  {
    title: "קהילה",
    links: [
      { href: "/tools#whatsapp", label: "קבוצות וואטסאפ ופייסבוק" },
      { href: "/tools#updates", label: "מבזקי שטח" },
      { href: "/tools#contact", label: "אודות וצור קשר" },
    ],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      data-scroll-behavior="smooth"
      className={`${heebo.variable} ${rubik.variable}`}
    >
      <body className="font-sans antialiased min-h-dvh flex flex-col bg-background text-foreground">
        <MotionProvider>
          <SearchProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-primary-foreground focus:shadow-lg"
            >
              דלג לתוכן המרכזי
            </a>
            <SiteHeader />
            <main id="main-content" className="flex-1 pb-6">
              {children}
            </main>
          <footer className="border-t border-border bg-muted pt-10 pb-20 md:pb-10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="mb-8 flex flex-col gap-2.5 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/"
                  className="inline-flex w-fit items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/muchiler-logo.webp"
                    alt="מוצ׳ילר — דרום ומרכז אמריקה"
                    width={254}
                    height={126}
                    loading="lazy"
                    decoding="async"
                    className="h-9 w-auto"
                  />
                </Link>
                <p className="text-xs text-muted-foreground">
                  פורטל התרמילאים המוביל לדרום ומרכז אמריקה מאז 2011
                </p>
              </div>

              <nav
                aria-label="מפת אתר"
                className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5"
              >
                {FOOTER_PILLARS.map((pillar) => (
                  <div key={pillar.title}>
                    <p className="mb-2.5 text-xs font-bold text-foreground">
                      {pillar.title}
                    </p>
                    <ul className="space-y-0.5 text-xs text-muted-foreground">
                      {pillar.links.map((link) => (
                        <li key={`${link.href}-${link.label}`}>
                          <Link
                            href={link.href}
                            className="inline-flex min-h-9 md:min-h-7 items-center py-1 hover:text-primary transition-colors"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>

              <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-between gap-4 border-t border-border pt-5 text-xs text-muted-foreground text-center sm:text-start">
                <div>
                  <strong className="font-semibold text-foreground">
                    מוצ׳ילר (Muchiler)
                  </strong>{" "}
                  • כל הזכויות שמורות <bdi dir="ltr">2011–2026</bdi> • דרום ומרכז אמריקה
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link
                    href="/accessibility"
                    className="inline-flex min-h-9 md:min-h-7 items-center py-1 hover:text-primary transition-colors"
                  >
                    הצהרת נגישות
                  </Link>
                  <span aria-hidden="true" className="text-border">
                    ·
                  </span>
                  <Link
                    href="/privacy"
                    className="inline-flex min-h-9 md:min-h-7 items-center py-1 hover:text-primary transition-colors"
                  >
                    מדיניות פרטיות
                  </Link>
                </div>
              </div>
            </div>
          </footer>
          <BottomNav />
          </SearchProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
