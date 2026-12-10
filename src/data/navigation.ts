export type NavPillarId = "countries" | "tools" | "community" | "muchicard";

export interface NavLinkItem {
  href: string;
  label: string;
  countrySlug?: string;
}

export interface NavDropdownGroup {
  heading?: string;
  links: NavLinkItem[];
}

export interface NavPillarConfig {
  id: NavPillarId;
  label: string;
  hint: string;
  href: string;
  matchPrefix: string;
  groups: NavDropdownGroup[];
  footerLink?: NavLinkItem;
}

export interface BottomNavTabConfig {
  id: NavPillarId;
  href: string;
  label: string;
}

export const NAV_PILLARS: NavPillarConfig[] = [
  {
    id: "countries",
    label: "מדינות",
    hint: "פרו, ברזיל, ארגנטינה, קולומביה ועוד",
    href: "/countries",
    matchPrefix: "/countries",
    groups: [
      {
        heading: "דרום אמריקה",
        links: [
          { href: "/countries/peru", label: "פרו", countrySlug: "peru" },
          { href: "/countries/brazil", label: "ברזיל", countrySlug: "brazil" },
          { href: "/countries/argentina", label: "ארגנטינה", countrySlug: "argentina" },
          { href: "/countries/colombia", label: "קולומביה", countrySlug: "colombia" },
        ],
      },
      {
        heading: "מרכז אמריקה",
        links: [
          { href: "/countries/mexico", label: "מקסיקו", countrySlug: "mexico" },
          { href: "/countries/nicaragua", label: "ניקרגואה", countrySlug: "nicaragua" },
        ],
      },
    ],
    footerLink: { href: "/countries", label: "לכל 27 המדינות" },
  },
  {
    id: "tools",
    label: "שירותים לדרך",
    hint: "ביטוח, eSIM, מחשבון מט״ח, רופא",
    href: "/tools",
    matchPrefix: "/tools",
    groups: [
      {
        heading: "לפני הטיסה",
        links: [
          { href: "/tools#travel-insurance", label: "ביטוח נסיעות" },
          { href: "/tools#max-card", label: "Max 1%" },
          { href: "/tools#flyout", label: "FlyOut" },
          { href: "/tools#esim", label: "eSIM" },
          { href: "/tools#magnus", label: "Magnus" },
        ],
      },
      {
        heading: "כבר בשטח",
        links: [
          { href: "/tools#muchibus", label: "MuchiBus" },
          { href: "/tools#booking", label: "Booking & Entrada" },
          { href: "/tools#doctor-insurance", label: "רופא עד ההוסטל" },
          { href: "/tools#currency-calculator", label: "מחשבון מט״ח" },
        ],
      },
    ],
    footerLink: { href: "/tools", label: "לכל השירותים והכלים" },
  },
  {
    id: "community",
    label: "קבוצות ומדריכים",
    hint: "וואטסאפ, מבזקי שטח, אזהרות",
    href: "/community",
    matchPrefix: "/community",
    groups: [
      {
        links: [
          { href: "/community#whatsapp", label: "ערוץ הוואטסאפ וקהילות" },
          { href: "/community#updates", label: "מבזקי שטח חמים" },
          { href: "/community#warnings", label: "אזהרות ודיס-המלצות" },
          { href: "/community#guides", label: "מדריכים כלליים" },
          { href: "/community#contact", label: "אודות וצור קשר" },
        ],
      },
    ],
  },
  {
    id: "muchicard",
    label: "מוצ׳יקארד",
    hint: "800+ הנחות, הארכת תוקף",
    href: "/muchicard",
    matchPrefix: "/muchicard",
    groups: [
      {
        links: [
          { href: "/muchicard", label: "כל ההנחות" },
          { href: "/muchicard/peru", label: "פרו", countrySlug: "peru" },
          { href: "/muchicard/brazil", label: "ברזיל", countrySlug: "brazil" },
          { href: "/muchicard/argentina", label: "ארגנטינה", countrySlug: "argentina" },
          { href: "/muchicard/colombia", label: "קולומביה", countrySlug: "colombia" },
          { href: "/muchicard?renew=1", label: "הארכת תוקף" },
        ],
      },
    ],
  },
];

export const BOTTOM_NAV_TABS: BottomNavTabConfig[] = [
  { id: "countries", href: "/countries", label: "מדינות" },
  { id: "tools", href: "/tools", label: "שירותים" },
  { id: "community", href: "/community", label: "קהילה" },
  { id: "muchicard", href: "/muchicard", label: "מוצ׳יקארד" },
];
