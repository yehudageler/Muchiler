import type { Metadata, Viewport } from "next";
import { Heebo } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BottomNav } from "@/components/layout/BottomNav";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#135d94",
};

export const metadata: Metadata = {
  title: {
    default: "מוצ׳ילר | המדריך המלא לדרום ומרכז אמריקה ומועדון מוצ׳יקארד",
    template: "%s | מוצ׳ילר",
  },
  description:
    "פורטל התרמילאים המוביל בישראל לדרום ומרכז אמריקה: מדריכי מדינות מקיפים, אינדקס 800+ הנחות מוצ׳יקארד, אוטובוסים (MuchiBus), אטרקציות (Entrada) וקהילות וואטסאפ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" suppressHydrationWarning>
      <body className={`${heebo.variable} antialiased min-h-dvh flex flex-col`}>
        <SiteHeader />
        <main className="flex-1 pb-24 md:pb-12">{children}</main>
        <footer className="hidden md:block border-t border-border bg-card py-8">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-muted-foreground">
            <div>
              <strong className="text-foreground">מוצ׳ילר (Muchiler)</strong> •
              כל הזכויות שמורות 2011–2026 • תשתית חדשה מותאמת למובייל ול-SEO
            </div>
            <div className="flex items-center gap-4 font-semibold">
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
                תצוגת לוח ניהול לבעלים
              </Link>
            </div>
          </div>
        </footer>
        <BottomNav />
      </body>
    </html>
  );
}
