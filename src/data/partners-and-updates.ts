import type {
  CommunityGuideLink,
  CurrencyRate,
  HotUpdate,
  PartnerTool,
} from "@/types/muchiler";

export const PARTNER_TOOLS_DATA: PartnerTool[] = [
  {
    id: "travel-insurance",
    name: "ביטוח נסיעות לתרמילאים",
    shortTitle: "ביטוח נסיעות",
    cardTitle: "ביטוח נסיעות לתרמילאים",
    tagline:
      "כיסוי לטרקים בגובה רב, ספורט אתגרי וחילוץ, עם סוכן אישי בוואטסאפ ומחשבון אונליין.",
    cardSummary:
      "כיסוי לטרקים בגובה רב, ספורט אתגרי וחילוץ, כולל PassportCard, עם סוכן אישי בוואטסאפ והשוואה במחשבון Safe4You.",
    homeSummary:
      "כיסוי לטרקים בגובה רב, ספורט אתגרי וחילוץ, עם סוכן אישי בוואטסאפ ומחשבון אונליין.",
    cardNote: "שימו לב למגבלת 180 הימים של קופות החולים בטיול ארוך.",
    badge: "סוכן אישי + השוואה אונליין",
    highlightBadge: false,
    href: "/tools#travel-insurance",
    ctaLabel: "לפרטי ביטוח ומחשבון Safe4You",
    iconName: "ShieldCheck",
    featuredOnHome: true,
    opensDetailSheet: true,
    details: [
      "קופות החולים מוגבלות לרוב עד 180 יום. לטיול ארוך בדרום אמריקה נדרשת פוליסת תרמילאים ייעודית.",
      "יש לוודא הרחבות לטרקים בגובה רב (מעל 3,000 מ׳), חילוץ והצלה וספורט אתגרי.",
      "ניתן לקבל הצעת מחיר מותאמת אישית או להתייעץ ישירות עם סוכן מטעם מוצ׳ילר.",
    ],
    subOffers: [
      {
        name: "PassportCard / Safe4You - השוואה וסוכן",
        perk: "ביטוח תרמילאים מלא כולל איתור וחילוץ וספורט אתגרי + טעינת כרטיס חירום",
        href: "https://www.muchiler.co.il/insurance.html",
      },
      {
        name: "התייעצות ישירה לבעיה רפואית בשטח",
        perk: "רופא בדוק שמגיע עד ההוסטל ומוכר להחזר בביטוח (זמינות 24/7)",
        href: "https://wa.me/51982861802",
      },
    ],
    category: "safety",
  },
  {
    id: "muchibus",
    name: "MuchiBus - אוטובוסים ומעבורות",
    shortTitle: "אוטובוסים (MuchiBus)",
    cardTitle: "MuchiBus - אוטובוסים ומעבורות",
    tagline:
      "הזמנת נסיעות ביבשת אונליין במיטות 180° עם תמיכה בוואטסאפ (בשיתוף Bookaway).",
    cardSummary:
      "הזמנת אוטובוסים במיטות 180° ומעבורות אונליין בכל היבשת, עם תמיכה בוואטסאפ.",
    cardNote: "10% הנחה קבועה עם הקופון המצורף.",
    badge: "10% הנחה • MUCHIBUS10",
    highlightBadge: true,
    href: "https://muchibus.bookaway.com/?offer_id=34&aff_id=2490",
    ctaLabel: "להזמנת אוטובוס ב-MuchiBus",
    couponCode: "MUCHIBUS10",
    iconName: "Bus",
    featuredOnHome: true,
    category: "transport",
  },
  {
    id: "entrada",
    name: "Entrada - אטרקציות וטרקים",
    shortTitle: "אטרקציות (Entrada)",
    cardTitle: "Entrada - אטרקציות וטרקים",
    tagline:
      "שריון טיולים, טרקים וסיורים בדרום ומרכז אמריקה בעברית מלאה ועם ביטול חינם.",
    cardSummary:
      "שריון טיולים, טרקים וסיורים בדרום ומרכז אמריקה בעברית מלאה ועם ביטול חינם.",
    badge: "ביטול חינם בעברית",
    highlightBadge: false,
    href: "https://www.entrada.co.il/",
    ctaLabel: "לאטרקציות ב-Entrada",
    iconName: "Compass",
    featuredOnHome: true,
    category: "activities",
  },
  {
    id: "flyout",
    name: "FlyOut - כרטיס יציאה בשניות",
    shortTitle: "כרטיס יציאה (FlyOut)",
    cardTitle: "FlyOut - כרטיס יציאה בשניות",
    tagline:
      "כרטיס טיסת יציאה תקין למעברי גבול ולצ׳ק-אין תוך דקות ישירות למייל, חינם לחברי מוצ׳יקארד (במקום 29 ₪).",
    cardSummary:
      "כרטיס טיסת יציאה תקין למעברי גבול ולצ׳ק-אין תוך דקות ישירות למייל, חינם לחברי מוצ׳יקארד (במקום 29 ₪).",
    badge: "חינם לחברי מוצ׳יקארד!",
    highlightBadge: true,
    href: "https://www.flyout.co.il/",
    ctaLabel: "הפקת כרטיס FlyOut",
    iconName: "PlaneTakeoff",
    featuredOnHome: true,
    category: "transport",
  },
  {
    id: "max-card",
    name: "כרטיס אשראי Max Muchiler",
    shortTitle: "אשראי 1% עמלה (Max)",
    cardTitle: "כרטיס אשראי Max Muchiler",
    tagline:
      "0 ₪ דמי כרטיס לכל החיים, 1% עמלת גיהוץ ומשיכה + טרקלין דן/לה פרינה בנתב״ג. אינו תלוי במוצ׳יקארד · חיוב מיידי בחו״ל שלא תופס מסגרת אשראי בישראל.",
    cardSummary:
      "0 ₪ דמי כרטיס לכל החיים, 1% עמלת גיהוץ ומשיכה וטרקלין בנתב״ג. חיוב מיידי בחו״ל שלא תופס מסגרת בארץ.",
    homeSummary:
      "0 ₪ דמי כרטיס, 1% עמלת מט״ח וטרקלין בנתב״ג, בלי לתפוס מסגרת בארץ.",
    cardNote: "אינו תלוי בהרשמה למוצ׳יקארד.",
    badge: "0 ₪ דמי כרטיס · 1% עמלה",
    highlightBadge: false,
    href: "https://www.max.co.il/cards/muchiler",
    ctaLabel: "להזמנת כרטיס Max מוצ׳ילר",
    iconName: "CreditCard",
    featuredOnHome: true,
    category: "finance",
  },
  {
    id: "esim",
    name: "Muchiler eSIM - גלישה בינלאומית",
    shortTitle: "חבילת eSIM ליבשת",
    cardTitle: "Muchiler eSIM - גלישה בינלאומית",
    tagline:
      "TravelSim Muchiler (35GB לחודשיים + 100 דק׳ ב-65 ₪ לחודש), לצד 15% הנחה ב-Airalo ו-20% ב-eSimo ו-VOYE.",
    cardSummary:
      "TravelSim Muchiler (35GB לחודשיים + 100 דק׳ ב-65 ₪ לחודש), לצד 15% הנחה ב-Airalo ו-20% ב-eSimo ו-VOYE.",
    badge: "קוד קופון: MUCHILER",
    highlightBadge: false,
    href: "/tools#esim",
    ctaLabel: "להשוואת חבילות eSIM",
    couponCode: "MUCHILER",
    iconName: "Smartphone",
    featuredOnHome: true,
    opensDetailSheet: true,
    details: [
      "חדש: חבילת TravelSim Muchiler במחיר סים מקומי - 35GB לחודשיים + 100 דקות שיחה ב-65 ₪ לחודש (לפני עליית המחירים ב-1.1.27).",
      "התקנה מהירה מישראל לפני העלייה למטוס כדי לנחות עם וואטסאפ, אובר וניווט פעילים.",
      "הנחות קבועות בספקי ה-eSIM המובילים עם הקופון MUCHILER.",
    ],
    subOffers: [
      {
        name: "TravelSim Muchiler",
        perk: "35GB לחודשיים + 100 דק׳ שיחה ב-65 ₪ לחודש",
        href: "https://www.muchiler.co.il/muchicard-il/satellite.html#esim",
      },
      {
        name: "eSimo",
        perk: "20% הנחה + 1GB בונוס לחברי מוצ׳יקארד",
        couponCode: "MUCHILER",
        href: "https://www.muchiler.co.il/muchicard-il/satellite.html#esim",
      },
      {
        name: "VOYE",
        perk: "20% הנחה על חבילות גלישה ביבשת",
        couponCode: "MUCHILER",
        href: "https://www.muchiler.co.il/muchicard-il/satellite.html#esim",
      },
      {
        name: "Airalo",
        perk: "15% הנחה בהזנת קופון MUCHILER",
        couponCode: "MUCHILER",
        href: "https://www.muchiler.co.il/muchicard-il/satellite.html#esim",
      },
    ],
    category: "connectivity",
  },
  {
    id: "doctor-insurance",
    name: "רופא עד ההוסטל 24/7",
    shortTitle: "רופא להוסטל וביטוח",
    cardTitle: "רופא עד ההוסטל 24/7",
    tagline:
      "רופא בדוק שמגיע עד החדר בהוסטל (מוכר בביטוח) והצעות משתלמות לביטוח תרמילאים.",
    cardSummary:
      "רופא בדוק שמגיע ישירות לחדר בהוסטל, מוכר להחזר בביטוח הנסיעות.",
    cardNote: "זמינות מיידית 24/7 בוואטסאפ.",
    badge: "זמינות 24/7 בוואטסאפ",
    highlightBadge: true,
    href: "https://wa.me/51982861802",
    ctaLabel: "פנייה בוואטסאפ לרופא",
    iconName: "Stethoscope",
    featuredOnHome: true,
    category: "safety",
  },
  {
    id: "booking",
    name: "Booking.com - מלונות והוסטלים",
    shortTitle: "לינה (Booking.com)",
    cardTitle: "Booking.com - מלונות והוסטלים",
    tagline:
      "השוואת מחירים והזמנת לינה גמישה בכל דרום ומרכז אמריקה עם אפשרות ביטול חינם.",
    cardSummary:
      "השוואת מחירים והזמנת לינה גמישה בכל דרום ומרכז אמריקה עם אפשרות ביטול חינם.",
    badge: "ביטול גמיש • הזמנה מיידית",
    highlightBadge: false,
    href: "https://www.booking.com/?aid=1902994",
    ctaLabel: "להזמנה ב-Booking",
    iconName: "Building2",
    featuredOnHome: false,
    category: "activities",
  },
  {
    id: "magnus",
    name: "מכשיר לווייני Magnus לטרקים",
    shortTitle: "לוויין Magnus",
    cardTitle: "מכשיר לווייני Magnus לטרקים",
    tagline:
      "תקשורת לוויינית ולחצן מצוקה לטרקים ללא קליטה: 14% הנחה בעגלה ב-MAGNUS ו-10% או 8 ₪ ליום בעולם קטן.",
    cardSummary:
      "תקשורת לוויינית ולחצן מצוקה לטרקים ללא קליטה: 14% הנחה בעגלה ב-MAGNUS ו-10% או 8 ₪ ליום בעולם קטן.",
    badge: "14% ב-MAGNUS · 10% בעולם קטן",
    highlightBadge: true,
    href: "/tools#magnus",
    ctaLabel: "לפרטי הטבות מכשיר לווייני",
    iconName: "Radio",
    featuredOnHome: false,
    opensDetailSheet: true,
    details: [
      "בטרקים ארוכים בהרים (כמו הוואי וואש, אל צ׳אלטן או וואראז) אין קליטה סלולרית. מכשיר לווייני מאפשר הודעות דו-כיווניות ולחצן מצוקה 24/7.",
      "הטבות בלעדיות למטיילי מוצ׳ילר אצל הספקים המובילים בישראל לפני היציאה לשטח.",
    ],
    subOffers: [
      {
        name: "MAGNUS",
        perk: "14% הנחה אוטומטית בעגלה למטיילי מוצ׳ילר",
        href: "https://www.muchiler.co.il/muchicard-il/satellite.html",
      },
      {
        name: "עולם קטן",
        perk: "10% הנחה או 8 ₪ ליום בהשכרת מכשיר לווייני",
        href: "https://www.muchiler.co.il/muchicard-il/satellite.html",
      },
    ],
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
    id: "upd-3",
    countryNameHe: "קובה",
    dateLabel: "20.12.2026",
    tag: "חירום ובטיחות",
    title: "סטטוס מצב בקובה: המדינה עדיין חווה מחסור בחשמל ומזון",
    summary:
      "חלק מהקאסות מצוידות בגנרטורים ופאנלים סולריים; למטיילים בקובה מומלץ לוודא זאת מראש ולהצטייד בסוללות גיבוי (Power Bank).",
    href: "/countries/cuba",
  },
  {
    id: "upd-4",
    countryNameHe: "צ׳ילה",
    dateLabel: "13.12.2026",
    tag: "חירום ובטיחות",
    title: "גל אכיפה וקנסות עתק על הדלקת אש ועישון בטורס דל פיינה",
    summary:
      "מתחילת דצמבר הורחקו לפחות 8 תיירים זרים מהשמורה ונרשמו מעצרים. חל איסור מוחלט על הדלקת אש, גזיות ועישון באזורים לא מורשים, עם קנס של מיליון פסו (מעל 1,000$) ואף עונש פלילי.",
    href: "/community#warn-cl-1",
  },
  {
    id: "upd-1",
    countryNameHe: "ברזיל",
    dateLabel: "דצמבר 2026",
    tag: "קרנבל 2027",
    title: "נפתחה ההיערכות לקרנבל 2027 בריו, סלבדור ופלוריאנופוליס",
    summary:
      "עדכנו באתר את רשימת האירועים, המסיבות וההופעות לקרנבל 2027, יחד עם ההמלצות והמדריכים למטיילים.",
    href: "/countries/brazil#carnival",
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
      "איך להתנהל עם כסף בטיול, איפה מושכים מזומן בלי עמלה, ויזה וסלולר מקומי (מתוך מדריך פרו).",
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
