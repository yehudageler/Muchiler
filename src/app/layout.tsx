import type { Metadata, Viewport } from "next";
import { Heebo } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { getQuickSearchIndex } from "@/lib/data";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BottomNav } from "@/components/layout/BottomNav";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://muchiler-poc.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#135d94",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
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

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("muchiler_theme");if(t==="ocean-sunset"||t==="andes-jungle"||t==="classic-blue"){document.documentElement.setAttribute("data-theme",t);var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute("content",t==="andes-jungle"?"#14532d":t==="classic-blue"?"#1d84c7":"#135d94");}}}catch(e){}})();`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchItems = await getQuickSearchIndex();

  return (
    <html lang="he" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className={`${heebo.variable} antialiased min-h-dvh flex flex-col`}>
        <SiteHeader searchItems={searchItems} />
        <main className="flex-1 pb-6">{children}</main>
        <footer className="border-t border-border bg-card pt-6 pb-24 md:py-8">
          <div className="mx-auto flex max-w-6xl flex-col sm:flex-row flex-wrap items-center justify-between gap-4 px-4 sm:px-6 text-xs text-muted-foreground text-center sm:text-start">
            <div>
              <strong className="text-foreground">מוצ׳ילר (Muchiler)</strong> •
              כל הזכויות שמורות 2011–2026 • פורטל המטיילים לדרום ומרכז אמריקה
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 font-semibold">
              <Link href="/countries/peru" className="hover:text-primary">
                מדריך פרו
              </Link>
              <Link href="/muchicard" className="hover:text-primary">
                מועדון מוצ׳יקארד
              </Link>
              <Link href="/tools" className="hover:text-primary">
                MuchiBus וכלים
              </Link>
              <Link href="/admin" className="hover:text-primary">
                לוח ניהול (הדגמה)
              </Link>
            </div>
          </div>
        </footer>
        <BottomNav />
      </body>
    </html>
  );
}
