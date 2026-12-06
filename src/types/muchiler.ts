export type ThemePalette = "ocean-sunset" | "andes-jungle" | "classic-blue";

export type HeroPalette =
  | "andes"
  | "amazon"
  | "patagonia"
  | "caribbean"
  | "pacific"
  | "volcano";

export type WhatsAppLanguage = "he" | "en" | "es";

export type BenefitCategory =
  | "hostels"
  | "attractions"
  | "transport"
  | "carnival";

export interface EmbeddedActionCard {
  title: string;
  badge: string;
  description: string;
  ctaLabel: string;
  href: string;
  couponCode?: string;
  variant: "partner" | "muchicard" | "warning";
}

export interface GuideQuickLink {
  label: string;
  href: string;
  isWhatsApp?: boolean;
}

export interface GuideCollapsibleItem {
  id: string;
  title: string;
  body: string;
}

export interface GuideSubSection {
  id: string;
  originalHeading: string;
  summary?: string;
  paragraphs?: string[];
  bullets: string[];
  collapsibleItems?: GuideCollapsibleItem[];
  collapsibleLabel?: string;
  defaultOpen?: boolean;
  quickLinks?: GuideQuickLink[];
  actionCard?: EmbeddedActionCard;
}

export interface GuideChapter {
  id: string;
  shortLabel: string;
  title: string;
  iconName: string;
  intro: string;
  subSections: GuideSubSection[];
}

export interface Country {
  slug: string;
  legacyUrl: string;
  nameHe: string;
  nameEn: string;
  flag: string;
  region: "south-america" | "central-america";
  regionLabel: string;
  tagline: string;
  heroPalette: HeroPalette;
  bestSeason: string;
  shortSeason?: string;
  currencyName: string;
  currencyCode: string;
  visaSummary: string;
  zeroFeeAtms?: string[];
  whatsappGroupUrl: string;
  benefitsCount: number;
  isFullGuideReady: boolean;
  lastUpdated?: string;
  highlights: string[];
  chapters: GuideChapter[];
}

export type CountrySummary = Omit<Country, "chapters">;

export interface UnseededCountryMeta {
  slug: string;
  nameHe: string;
  nameEn: string;
  flag: string;
  region: "south-america" | "central-america";
  regionLabel: string;
  legacyUrl: string;
  heroPalette: HeroPalette;
  tagline?: string;
  highlights?: string[];
}

export interface MuchicardBenefit {
  id: string;
  countrySlug: string;
  countryNameHe: string;
  city: string;
  category: BenefitCategory;
  categoryLabel: string;
  nameHe: string;
  nameEn: string;
  discountBadge: string;
  discountBadgeEn: string;
  description: string;
  whatsappPhone: string;
  whatsappLang: WhatsAppLanguage;
  secondaryWhatsappPhone?: string;
  secondaryWhatsappLang?: WhatsAppLanguage;
  secondaryLabelHe?: string;
  isIsraeliFriendly?: boolean;
  isKosherFriendly?: boolean;
  bookingUrl?: string;
  entradaUrl?: string;
  reviewsUrl?: string;
  exclusionNote?: string;
}

export interface SafetyWarning {
  id: string;
  countrySlug: string;
  countryNameHe: string;
  city: string;
  severity: "critical" | "warning";
  title: string;
  details: string;
}

export interface PartnerTool {
  id: string;
  name: string;
  shortTitle: string;
  tagline: string;
  badge: string;
  href: string;
  couponCode?: string;
  iconName: string;
  featuredOnHome: boolean;
  category: "transport" | "finance" | "safety" | "connectivity" | "activities";
}

export interface HotUpdate {
  id: string;
  countryNameHe: string;
  dateLabel: string;
  tag: "חירום ובטיחות" | "קרנבל 2027" | "עדכון שטח";
  title: string;
  summary: string;
  href: string;
}

export interface CommunityGuideLink {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
  iconName: string;
}

export interface CurrencyRate {
  code: string;
  nameHe: string;
  symbol: string;
  flag: string;
  rateFromIls: number; // 1 ILS = X local currency
}

export interface MuchicardApplication {
  id: string;
  fullNameEn: string;
  phone: string;
  email: string;
  wantsInsuranceQuote: boolean;
  growPaymentStatus: "paid" | "pending";
  growTransactionId: string;
  submittedAt: string;
  createdAtIso?: string;
  status: "pending_review" | "approved" | "rejected" | "pending_payment";
  avatarInitials: string;
  selfieStoragePath?: string;
  cardImageStoragePath?: string;
}

export type QuickSearchKind =
  | "country"
  | "guide"
  | "benefit"
  | "tool"
  | "warning";

export interface QuickSearchItem {
  id: string;
  kind: QuickSearchKind;
  title: string;
  subtitle: string;
  badge?: string;
  href: string;
  keywords: string;
  countrySlug?: string;
  countryNameHe?: string;
  city?: string;
  whatsappLang?: WhatsAppLanguage;
  isKosherFriendly?: boolean;
  isFullGuideReady?: boolean;
}
