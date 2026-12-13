import type { CountrySubGuide } from "@/types/muchiler";

/**
 * Specific destination & topic guides for Peru.
 * Links point to the live muchiler.co.il guides in the POC phase and can be
 * swapped to internal Payload CMS routes later without changing UI components.
 */
export const PERU_SUB_GUIDES: CountrySubGuide[] = [
  // 4 Featured Visual Anchor Guides (Top Grid)
  {
    id: "peru-cusco",
    title: "קוסקו והעמק הקדוש",
    subtitle: "בירת האינקה, מאצ׳ו פיצ׳ו וטרקים",
    href: "https://www.muchiler.co.il/peru/peruinfo/137-cusco.html",
    imageKey: "peru-cusco",
    featured: true,
  },
  {
    id: "peru-huaraz",
    title: "הווארז והסנטה קרוז",
    subtitle: "לגונות טורקיז ופסגות מושלגות",
    href: "https://www.muchiler.co.il/peru/peruinfo/157-huaraz.html",
    imageKey: "peru-huaraz",
    featured: true,
  },
  {
    id: "peru-lima",
    title: "לימה ומירהפלורס",
    subtitle: "אוכל, גלישה והתחלת הטיול",
    href: "https://www.muchiler.co.il/peru/peruinfo/108-limaatractions.html",
    imageKey: "peru-lima",
    featured: true,
  },
  {
    id: "peru-huacachina-arequipa",
    title: "וואקאצ׳ינה וארקיפה",
    subtitle: "דיונות מדבר וקניון הקולקה",
    href: "https://www.muchiler.co.il/peru/peruinfo/202-arequipa.html",
    imageKey: "peru-huacachina",
    featured: true,
  },

  // Contextual In-Chapter Sub-Guides
  {
    id: "peru-weather",
    title: "מדריך מזג האוויר המורחב בפרו",
    subtitle: "לפי אזורים (חוף, הרים, אמזונס) וטרקים בעונה הגשומה",
    href: "https://www.muchiler.co.il/peru/peruinfo/113-peruweather.html",
    chapterId: "overview",
    categoryLabel: "מזג אוויר",
    featured: false,
  },
  {
    id: "peru-machupicchu",
    title: "מדריך מאצ׳ו פיצ׳ו המלא",
    subtitle: "דרכי הגעה, רכבות וכרטיסים אונליין או במקום",
    href: "https://www.muchiler.co.il/peru/peruinfo/274-machupicchu.html",
    chapterId: "routes-cities",
    categoryLabel: "אתר חובה",
    featured: false,
  },
  {
    id: "peru-treks",
    title: "מדריך הטרקים של פרו",
    subtitle: "וואיוואש, סנטה קרוז, סלקנטאי ואינקה טרייל",
    href: "https://www.muchiler.co.il/peru/perutreks.html",
    chapterId: "routes-cities",
    categoryLabel: "טרקים",
    featured: false,
  },
  {
    id: "peru-ica",
    title: "מדריך איקה ופיסקו",
    subtitle: "דיונות וואקאצ׳ינה, כרמים ואיי באייסטס",
    href: "https://www.muchiler.co.il/peru/peruinfo/302-ica.html",
    chapterId: "routes-cities",
    categoryLabel: "מרכז פרו",
    featured: false,
  },
  {
    id: "peru-puno",
    title: "מדריך פונו ואגם טיטיקקה",
    subtitle: "האיים הצפים, טקילה ומעבר הגבול לבוליביה",
    href: "https://www.muchiler.co.il/peru/peruinfo/244-puno.html",
    chapterId: "routes-cities",
    categoryLabel: "דרום פרו",
    featured: false,
  },
  {
    id: "peru-nazca",
    title: "מדריך נאסקה",
    subtitle: "טיסה מעל קווי נאסקה וסקי חולות בסרו בלנקו",
    href: "https://www.muchiler.co.il/peru/peruinfo/316-nazca.html",
    chapterId: "routes-cities",
    categoryLabel: "דרום פרו",
    featured: false,
  },
  {
    id: "peru-mancora",
    title: "מדריך מנקורה",
    subtitle: "חופים, גלישה וצפייה בלוויתנים בצפון פרו",
    href: "https://www.muchiler.co.il/peru/peruinfo/234-mancora.html",
    chapterId: "routes-cities",
    categoryLabel: "צפון פרו",
    featured: false,
  },
  {
    id: "peru-trujillo",
    title: "מדריך טרוחיו",
    subtitle: "עיר הבוץ צ׳אן צ׳אן וגלישה בצ׳יקאמה",
    href: "https://www.muchiler.co.il/peru/peruinfo/425-trujillo.html",
    chapterId: "routes-cities",
    categoryLabel: "צפון פרו",
    featured: false,
  },
  {
    id: "peru-routes",
    title: "מדריך מעברים בין ערים ומדינות שכנות",
    subtitle: "אוטובוסים, זמנים ומעברי גבול לבוליביה, אקוודור וצ׳ילה",
    href: "https://www.muchiler.co.il/peru/routes.html",
    chapterId: "transport-stays",
    categoryLabel: "מעברים וגבולות",
    featured: false,
  },
];
