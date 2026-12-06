import type {
  CommunityGuideLink,
  CurrencyRate,
  HotUpdate,
  PartnerTool,
} from "@/types/muchiler";

export const PARTNER_TOOLS_DATA: PartnerTool[] = [
  {
    id: "muchibus",
    name: "MuchiBus - אוטובוסים ומעבורות",
    shortTitle: "אוטובוסים (MuchiBus)",
    tagline:
      "הזמנת נסיעות ביבשת אונליין במיטות 180° עם תמיכה בוואטסאפ (בשיתוף Bookaway).",
    badge: "10% הנחה • MUCHIBUS10",
    href: "https://muchibus.bookaway.com/?offer_id=34&aff_id=2490",
    couponCode: "MUCHIBUS10",
    iconName: "Bus",
    featuredOnHome: true,
    category: "transport",
  },
  {
    id: "entrada",
    name: "Entrada - אטרקציות וטרקים",
    shortTitle: "אטרקציות (Entrada)",
    tagline:
      "שריון טיולים, טרקים וסיורים בדרום ומרכז אמריקה בעברית מלאה ועם ביטול חינם.",
    badge: "ביטול חינם בעברית",
    href: "https://www.entrada.co.il/",
    iconName: "Compass",
    featuredOnHome: true,
    category: "activities",
  },
  {
    id: "flyout",
    name: "FlyOut - כרטיס יציאה בשניות",
    shortTitle: "כרטיס יציאה (FlyOut)",
    tagline:
      "כרטיס טיסת יציאה תקין למעברי גבול ולצ׳ק-אין תוך דקות ישירות למייל, חינם לחברי מוצ׳יקארד (במקום 29 ₪).",
    badge: "חינם לחברי מוצ׳יקארד!",
    href: "https://www.flyout.co.il/",
    iconName: "PlaneTakeoff",
    featuredOnHome: true,
    category: "transport",
  },
  {
    id: "max-card",
    name: "כרטיס אשראי Max Muchiler",
    shortTitle: "אשראי 1% עמלה (Max)",
    tagline:
      "0 ₪ דמי כרטיס לכל החיים, 1% עמלת גיהוץ ומשיכה + טרקלין דן/לה פרינה בנתב״ג. אינו תלוי במוצ׳יקארד · חיוב מיידי בחו״ל שלא תופס מסגרת אשראי בישראל.",
    badge: "0 ₪ דמי כרטיס · 1% עמלה",
    href: "https://www.max.co.il/cards/muchiler",
    iconName: "CreditCard",
    featuredOnHome: true,
    category: "finance",
  },
  {
    id: "esim",
    name: "Muchiler eSIM - גלישה בינלאומית",
    shortTitle: "חבילת eSIM ליבשת",
    tagline:
      "חדש: TravelSim Muchiler — חבילות סים ו-eSIM במחיר סים מקומי (35GB לחודשיים + 100 דקות ב-65 ₪ לחודש, לפני עליית המחירים ב-1.1.27), לצד קופון MUCHILER (15% ב-Airalo, 20% ב-eSimo + בונוס 1GB למוצ׳יקארד, ו-20% ב-VOYE).",
    badge: "קוד קופון: MUCHILER",
    href: "https://www.muchiler.co.il/muchicard-il/satellite.html",
    couponCode: "MUCHILER",
    iconName: "Smartphone",
    featuredOnHome: true,
    category: "connectivity",
  },
  {
    id: "doctor-insurance",
    name: "רופא עד ההוסטל + ביטוח מטיילים",
    shortTitle: "רופא להוסטל וביטוח",
    tagline:
      "רופא בדוק שמגיע עד החדר בהוסטל (מוכר בביטוח) והצעות משתלמות לביטוח תרמילאים.",
    badge: "זמינות 24/7 בוואטסאפ",
    href: "https://wa.me/51982861802",
    iconName: "Stethoscope",
    featuredOnHome: true,
    category: "safety",
  },
  {
    id: "booking",
    name: "Booking.com - מלונות והוסטלים",
    shortTitle: "לינה (Booking.com)",
    tagline:
      "השוואת מחירים והזמנת לינה גמישה בכל דרום ומרכז אמריקה עם אפשרות ביטול חינם.",
    badge: "ביטול גמיש • הזמנה מיידית",
    href: "https://www.booking.com/?aid=1902994",
    iconName: "Building2",
    featuredOnHome: false,
    category: "activities",
  },
  {
    id: "magnus",
    name: "מכשיר לווייני Magnus לטרקים",
    shortTitle: "לוויין Magnus",
    tagline:
      "תקשורת לוויינית ולחצן מצוקה לטרקים ללא קליטה: 14% הנחה בעגלה ב-MAGNUS ו-10% או 8 ₪ ליום בעולם קטן.",
    badge: "14% ב-MAGNUS · 10% בעולם קטן",
    href: "https://www.muchiler.co.il/muchicard-il/satellite.html",
    iconName: "Radio",
    featuredOnHome: false,
    category: "safety",
  },
  {
    id: "whatsapp-hub",
    name: "קהילות הוואטסאפ של מוצ׳ילר",
    shortTitle: "קבוצות וואטסאפ",
    tagline:
      "עשרות קבוצות פעילות לפי מדינות, גל עולה/יורד, חיפוש שותפים ועדכוני שטח.",
    badge: "קהילה חיה 24/7",
    href: "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04",
    iconName: "MessageCircle",
    featuredOnHome: false,
    category: "connectivity",
  },
];

export const HOT_UPDATES_DATA: HotUpdate[] = [
  {
    id: "upd-1",
    countryNameHe: "ברזיל",
    dateLabel: "דצמבר 2026",
    tag: "קרנבל 2027",
    title: "נפתחה ההיערכות לקרנבל 2027 בריו, סלבדור ופלוריאנופוליס",
    summary:
      "הקרנבל בפתח — רשימת האירועים המרכזיים, הפסטיבלים, המסיבות ואמני הענק עודכנו באתר, לצד מדריכי הקרנבל והנחות הכרטיסים של מוצ׳יקארד.",
    href: "/muchicard/brazil?cat=carnival",
  },
  {
    id: "upd-2",
    countryNameHe: "פרו",
    dateLabel: "דצמבר 2026",
    tag: "עדכון שטח",
    title: "הזמנת כרטיסים למאצ׳ו פיצ׳ו ומסלולי הכניסה החדשים",
    summary:
      "משרד התרבות הפרואני אוכף חלוקה למסלולים מוגדרים במסלולי כניסה 1-3. מומלץ לשריין כניסה מראש לפני ההגעה לקוסקו.",
    href: "/countries/peru#routes-cities",
  },
  {
    id: "upd-3",
    countryNameHe: "קובה",
    dateLabel: "2.12.2026",
    tag: "חירום ובטיחות",
    title: "סטטוס מצב בקובה: המדינה עדיין חווה מחסור בחשמל",
    summary:
      "חלק מהקאסות מצוידות בגנרטורים ופאנלים סולריים; למטיילים בקובה מומלץ לוודא זאת מראש ולהצטייד בסוללות גיבוי (Power Bank).",
    href: "/countries/cuba",
  },
];

export const COMMUNITY_GUIDES_DATA: CommunityGuideLink[] = [
  {
    id: "pre-trip",
    title: "צ׳קליסט והכנות לפני הטיסה",
    subtitle:
      "ביטוח נסיעות לתרמילאים, כרטיס Max 1%, כרטיס יציאה FlyOut, חבילת eSIM ותקשורת לוויינית.",
    badge: "לפני הטיסה",
    href: "/tools#before-flight",
    iconName: "PlaneTakeoff",
  },
  {
    id: "carnival-2027",
    title: "ספיישל קרנבל 2027 בברזיל",
    subtitle:
      "היערכות מוקדמת לריו, סלבדור, פלוריאנופוליס ומורו - לינה, סמבודרום והנחות חברים.",
    badge: "קרנבל 2027",
    href: "/countries/brazil#carnival",
    iconName: "Sparkles",
  },
  {
    id: "money-budget",
    title: "תקציב, מט״ח וכספומטים ללא עמלה",
    subtitle:
      "ניהול כסף חכם בטיול, כספומטים פטורים מעמלה, ויזה וסלולר מקומי (מתוך מדריך פרו).",
    badge: "תקציב וכסף",
    href: "/countries/peru#logistics-money",
    iconName: "Coins",
  },
  {
    id: "gear-safety",
    title: "ציוד, בטיחות בטרקים ורופא עד ההוסטל",
    subtitle:
      "היערכות לטרקים בגובה רב, כללי בטיחות בשטח וזמינות רופא 24/7 מוכר בביטוח.",
    badge: "ציוד ובטיחות",
    href: "/countries/peru#safety-medical",
    iconName: "ShieldCheck",
  },
];

export const CURRENCY_RATES_DATA: CurrencyRate[] = [
  {
    code: "PEN",
    nameHe: "סול פרואני (פרו)",
    symbol: "S/",
    flag: "🇵🇪",
    rateFromIls: 1.03,
  },
  {
    code: "USD",
    nameHe: "דולר אמריקאי",
    symbol: "$",
    flag: "🇺🇸",
    rateFromIls: 0.28,
  },
  {
    code: "BRL",
    nameHe: "ריאל ברזילאי (ברזיל)",
    symbol: "R$",
    flag: "🇧🇷",
    rateFromIls: 1.62,
  },
  {
    code: "ARS",
    nameHe: "פזו ארגנטינאי (ארגנטינה)",
    symbol: "ARS",
    flag: "🇦🇷",
    rateFromIls: 315,
  },
  {
    code: "COP",
    nameHe: "פזו קולומביאני (קולומביה)",
    symbol: "COP",
    flag: "🇨🇴",
    rateFromIls: 1180,
  },
  {
    code: "MXN",
    nameHe: "פזו מקסיקני (מקסיקו)",
    symbol: "MX$",
    flag: "🇲🇽",
    rateFromIls: 5.5,
  },
  {
    code: "CLP",
    nameHe: "פזו צ׳יליאני (צ׳ילה)",
    symbol: "CLP$",
    flag: "🇨🇱",
    rateFromIls: 260,
  },
];
