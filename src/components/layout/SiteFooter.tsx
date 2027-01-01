import Link from "next/link";
import { Bdi } from "@/components/ui/bdi";

const WHATSAPP_CHANNEL_URL =
  "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04";
const FACEBOOK_GROUP_URL =
  "https://www.facebook.com/groups/359722214216952/";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-vip-surface pt-10 pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-vip-foreground md:pt-14 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 lg:grid-cols-12 lg:gap-8 text-start">
          {/* Brand, Description & Social Icons */}
          <div className="col-span-2 md:col-span-4 lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex w-fit items-center rounded-lg bg-white px-2.5 py-1.5 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vip-gold"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/muchiler-logo.webp"
                alt="מוצ׳ילר - דרום ומרכז אמריקה"
                width={254}
                height={126}
                loading="lazy"
                decoding="async"
                className="h-8 w-auto"
              />
            </Link>
            <p className="max-w-[280px] text-sm text-white/80 leading-relaxed">
              מדריך הטיולים ומועדון ההטבות למטיילים בדרום ומרכז אמריקה מאז{" "}
              <Bdi>2011</Bdi>.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={WHATSAPP_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ערוץ הוואטסאפ של מוצ׳ילר"
                className="flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/15 transition-colors"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.03 2C6.51 2 2.04 6.47 2.04 12c0 1.77.46 3.5 1.34 5.02L2 22l5.11-1.34A9.94 9.94 0 0 0 12.03 22c5.52 0 10-4.48 10-10S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.91-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38.2 0 .4 0 .58.01.18.01.43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.07.12.07.72-.18 1.42z" />
                </svg>
              </a>
              <a
                href={FACEBOOK_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="קהילת הפייסבוק של מוצ׳ילר"
                className="flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/15 transition-colors"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46H16.7V4.95c-.3-.04-1.32-.13-2.5-.13-2.48 0-4.18 1.51-4.18 4.29V11H7.3v3h2.72v8h3.48z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 1: Countries (using <p> for headings to preserve single-page SEO hierarchy) */}
          <div className="col-span-1 md:col-span-1 lg:col-span-2 space-y-3">
            <p className="font-heading text-sm font-bold text-white">מדינות</p>
            <ul className="space-y-0.5 md:space-y-2 text-sm text-white/80">
              <li>
                <Link
                  href="/countries/peru"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  פרו
                </Link>
              </li>
              <li>
                <Link
                  href="/countries/brazil"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  ברזיל
                </Link>
              </li>
              <li>
                <Link
                  href="/countries/argentina"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  ארגנטינה
                </Link>
              </li>
              <li>
                <Link
                  href="/countries/colombia"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  קולומביה
                </Link>
              </li>
              <li>
                <Link
                  href="/countries/mexico"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  מקסיקו
                </Link>
              </li>
              <li>
                <Link
                  href="/countries"
                  className="inline-block py-1.5 md:py-0.5 font-semibold text-vip-gold/90 hover:text-vip-gold transition-colors"
                >
                  לכל <Bdi>27</Bdi> היעדים
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: MuchiCard */}
          <div className="col-span-1 md:col-span-1 lg:col-span-2 space-y-3">
            <p className="font-heading text-sm font-bold text-white">
              מוצ׳יקארד
            </p>
            <ul className="space-y-0.5 md:space-y-2 text-sm text-white/80">
              <li>
                <Link
                  href="/muchicard"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  כל ההנחות
                </Link>
              </li>
              <li>
                <Link
                  href="/muchicard?join=1"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  הצטרפות למוצ׳יקארד
                </Link>
              </li>
              <li>
                <Link
                  href="/muchicard?renew=1"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  הארכת תוקף
                </Link>
              </li>
              <li>
                <Link
                  href="/muchicard#how-it-works"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  איך מממשים?
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Tools */}
          <div className="col-span-1 md:col-span-1 lg:col-span-2 space-y-3">
            <p className="font-heading text-sm font-bold text-white">
              שירותים לדרך
            </p>
            <ul className="space-y-0.5 md:space-y-2 text-sm text-white/80">
              <li>
                <Link
                  href="/tools"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  כל השירותים והקופונים
                </Link>
              </li>
              <li>
                <Link
                  href="/tools#travel-insurance"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  ביטוח נסיעות
                </Link>
              </li>
              <li>
                <Link
                  href="/tools#doctor-insurance"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  רופא <Bdi>24/7</Bdi>
                </Link>
              </li>
              <li>
                <Link
                  href="/tools#currency-calculator"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  מחשבון מט״ח
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Community & Info */}
          <div className="col-span-1 md:col-span-1 lg:col-span-2 space-y-3">
            <p className="font-heading text-sm font-bold text-white">
              קהילה ומידע
            </p>
            <ul className="space-y-0.5 md:space-y-2 text-sm text-white/80">
              <li>
                <Link
                  href="/community"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  קבוצות ומבזקי שטח
                </Link>
              </li>
              <li>
                <Link
                  href="/community#warnings"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  אזהרות ודיס-המלצות
                </Link>
              </li>
              <li>
                <Link
                  href="/countries#prep-guides"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  מדריכי הכנה לטיול
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  אודות וצור קשר
                </Link>
              </li>
              <li>
                <Link
                  href="/accessibility"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  הצהרת נגישות
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="inline-block py-1.5 md:py-0.5 hover:text-vip-gold transition-colors"
                >
                  מדיניות פרטיות
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/75">
          © <Bdi>2011-2026</Bdi> מוצ׳ילר (<Bdi>Muchiler</Bdi>) · כל הזכויות שמורות
        </div>
      </div>
    </footer>
  );
}
