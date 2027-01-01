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
  | "restaurants"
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

export type CountryMapRouteId = "main" | "north" | "amazon";

export interface CountryMapStop {
  id: string;
  nameHe: string;
  shortLabel?: string;
  regionLabel: string;
  routes: CountryMapRouteId[];
  isAnchor?: boolean;
  lon: number;
  lat: number;
  labelPlacement: "left" | "right" | "top" | "bottom";
  labelDx?: number;
  labelDy?: number;
  summary: string;
  elevationLabel?: string;
  recommendedDays?: string;
  borderCrossingNote?: string;
  guideItemId: string;
  secondaryGuideItem?: { label: string; guideItemId: string };
  muchicardCityQuery?: string;
}

export interface CountryMapRouteSegment {
  routeId: CountryMapRouteId;
  stopIds: string[];
  dashed?: boolean;
}

export interface CountryMapNeighborLabel {
  nameHe: string;
  lon: number;
  lat: number;
  isWater?: boolean;
}

export interface CountryMapData {
  title: string;
  subtitle: string;
  viewBoxWidth: number;
  viewBoxHeight: number;
  bounds: {
    lonMin: number;
    lonMax: number;
    latMin: number;
    latMax: number;
    cosLat: number;
    padX: number;
    padY: number;
  };
  outlineCoords: [number, number][];
  continentBackdropCoords?: [number, number][];
  neighborBorders?: [number, number][][];
  amazonZoneCoords?: [number, number][];
  andesSpineCoords?: [number, number][];
  mountainPeaks?: [number, number][];
  rivers?: [number, number][][];
  borderCrossings?: {
    fromStopId: string;
    toLon: number;
    toLat: number;
    routeId: CountryMapRouteId;
  }[];
  lakes?: { nameHe: string; coords: [number, number][] }[];
  neighbors: CountryMapNeighborLabel[];
  routes: {
    id: CountryMapRouteId;
    label: string;
    description: string;
    tone: "primary" | "nature";
  }[];
  segments: CountryMapRouteSegment[];
  stops: CountryMapStop[];
  defaultStopId: string;
}

export interface CountrySubGuide {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  imageKey?: string;
  chapterId?: string;
  categoryLabel?: string;
  featured?: boolean;
}

export type CountryGuideTier = "full" | "summary" | "minimal";

export interface Country {
  legacyId?: string;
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
  guideTier?: CountryGuideTier;
  isMuchiCardLive?: boolean;
  lastUpdated?: string;
  highlights: string[];
  chapters: GuideChapter[];
  mapData?: CountryMapData;
  subGuides?: CountrySubGuide[];
}

export type CountrySummary = Omit<Country, "chapters" | "mapData" | "subGuides">;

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
  legacyId?: string;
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
  isLogoImage?: boolean;
  bookingUrl?: string;
  entradaUrl?: string;
  reviewsUrl?: string;
  exclusionNote?: string;
  imageUrl?: string;
  coverImageUrl?: string;
  address?: string;
  couponCode?: string;
  instagramUrl?: string;
  websiteUrl?: string;
  discountItems?: string[];
}

export interface MuchicardCountrySummary {
  slug: string;
  nameHe: string;
  region: "south-america" | "central-america";
  count: number;
  isMuchiCardLive: boolean;
}

export interface SafetyWarning {
  id: string;
  legacyId?: string;
  countrySlug: string;
  countryNameHe: string;
  city: string;
  severity: "critical" | "warning";
  title: string;
  details: string;
}

export interface PartnerSubOffer {
  name: string;
  perk: string;
  href?: string;
  couponCode?: string;
}

export interface PartnerTool {
  id: string;
  legacyId?: string;
  name: string;
  shortTitle: string;
  cardTitle?: string;
  tagline: string;
  cardSummary?: string;
  homeSummary?: string;
  cardNote?: string;
  badge: string;
  highlightBadge?: boolean;
  href: string;
  ctaLabel?: string;
  couponCode?: string;
  iconName: string;
  featuredOnHome: boolean;
  opensDetailSheet?: boolean;
  details?: string[];
  subOffers?: PartnerSubOffer[];
  category: "transport" | "finance" | "safety" | "connectivity" | "activities";
}

export interface HotUpdate {
  id: string;
  legacyId?: string;
  countryNameHe: string;
  dateLabel: string;
  tag: "חירום ובטיחות" | "קרנבל 2027" | "עדכון שטח";
  title: string;
  summary: string;
  href: string;
}

export interface CommunityGuideLink {
  id: string;
  legacyId?: string;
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
  growTransactionId?: string;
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
