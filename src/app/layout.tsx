import type { Metadata, Viewport } from "next";
import { Heebo, Rubik } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { MotionProvider } from "@/components/motion/MotionPrimitives";
import { SearchProvider } from "@/components/search/SearchProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BottomNav } from "@/components/layout/BottomNav";
import { PocAnalytics } from "@/components/analytics/PocAnalytics";

const heebo = Heebo({
  variable: "--font-heebo",
  weight: ["400", "500", "600", "700"],
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const rubik = Rubik({
  variable: "--font-rubik",
  weight: ["600", "700", "800"],
  subsets: ["hebrew", "latin"],
  display: "swap",
});

const ALLOW_INDEXING = process.env.ALLOW_INDEXING === "true";
const RAW_CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim() ?? "";
const CLARITY_ID = /^[a-zA-Z0-9]+$/.test(RAW_CLARITY_ID)
  ? RAW_CLARITY_ID
  : "";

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
    siteName: "מוצ׳ילר - דרום ומרכז אמריקה",
    title: "מוצ׳ילר | המדריך המלא לדרום ומרכז אמריקה ומועדון מוצ׳יקארד",
    description:
      "מדריכים ל-27 מדינות, רשימת 800+ הטבות מוצ׳יקארד, הזמנת אוטובוסים ואטרקציות בעברית.",
  },
  twitter: {
    card: "summary_large_image",
    title: "מוצ׳ילר | המדריך המלא לדרום ומרכז אמריקה ומועדון מוצ׳יקארד",
    description:
      "מדריכים ל-27 מדינות, רשימת 800+ הטבות מוצ׳יקארד, הזמנת אוטובוסים ואטרקציות בעברית.",
  },
};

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
            <SiteFooter />
            <BottomNav />
          </SearchProvider>
        </MotionProvider>
        {CLARITY_ID ? <PocAnalytics clarityId={CLARITY_ID} /> : null}
      </body>
    </html>
  );
}
