import type { Country, UnseededCountryMeta } from "@/types/muchiler";

export const COUNTRIES_DATA: Country[] = [
  {
    slug: "peru",
    legacyUrl: "/peru/perumain.html",
    nameHe: "פרו",
    nameEn: "Peru",
    flag: "🇵🇪",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    tagline:
      "בירת הטרקים והתרבות של היבשת, ממאצ׳ו פיצ׳ו וקוסקו, דרך פסגות הווארז ועד האמזונס והקולינריה של לימה.",
    heroPalette: "andes",
    bestSeason: "מאי-אוקטובר (יבש בהרים ובטרקים) • דצמבר-מרץ (חוף ולימה)",
    shortSeason: "מאי-אוק׳ (הרים)",
    currencyName: "סול פרואני",
    currencyCode: "PEN",
    visaSummary: "30-90 יום בכניסה ללא עלות • חובת הצגת כרטיס יציאה בטיסה",
    zeroFeeAtms: ["MultiRed", "Banco de la Nación", "BanBif"],
    whatsappGroupUrl: "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04",
    benefitsCount: 85,
    isFullGuideReady: true,
    lastUpdated: "דצמבר 2026",
    highlights: [
      "קוסקו ומאצ׳ו פיצ׳ו",
      "טרקים בהווארז (וואיוואש וסנטה קרוז)",
      "האמזונס (איקיטוס ומאנו)",
      "איקה, וואקאצ׳ינה וקווי נאסקה",
    ],
    chapters: [
      {
        id: "overview",
        shortLabel: "סקירה ומזג אוויר",
        title: "היכרות עם פרו ומתי כדאי להגיע",
        iconName: "Sun",
        intro:
          "פרו היא תחנת החובה הקלאסית של הטיול הגדול, מדינה שמחברת פסגות מושלגות בגובה 5,000 מטר, דיונות מדבר אינסופיות וג׳ונגל פראי.",
        subSections: [
          {
            id: "who-is-peru",
            originalHeading: "מי את פרו - תמונת מצב למטייל",
            defaultOpen: true,
            summary:
              "שילוב נדיר של טרקים מהיפים בעולם, היסטוריית אינקה, חיי מוצ׳ילרים תוססים ומחירים נוחים.",
            bullets: [
              "לימה הבירה: סצנה קולינרית עולמית, שכונות בטוחות ונעימות כמו מיראפלורס ובראנקו, ונקודת נחיתה נוחה להתארגנות.",
              "קוסקו (בירת היבשת למטיילים): הבסיס למאצ׳ו פיצ׳ו, הר הצבעים, לגונת הומנטאי, טרק סלקנטאי ואינקה ג׳אנגל.",
              "הווארז בצפון: מרכזת את טרקי האלפיניזם המרהיבים של רכס הקורדיירה בלאנקה ווואיוואש.",
              "משך טיול מומלץ: כדאי להקדיש לפרו בין 3 ל-5 שבועות כדי לשלב התאקלמות נכונה לגובה ללא לחץ.",
            ],
          },
          {
            id: "peru-weather",
            originalHeading: "מזג האוויר ועונות השנה בפרו",
            summary:
              "בפרו מזג האוויר הפוך בין רצועת החוף לבין הרי האנדים והג׳ונגל. חשוב לתכנן לפי אזורים.",
            bullets: [
              "חורף בהרים (יוני-ספטמבר): העונה היבשה והמומלצת ביותר לטרקים בהווארז ובקוסקו, ימים בהירים ולילות קרים מאוד בגובה.",
              "קיץ בחוף (דצמבר-פברואר): חם ושמשי בלימה, פאראקס וצפון פרו (מנקורה), אך גשום יותר בהרים.",
              "עונות מעבר (אפריל-מאי ואוקטובר-נובמבר): נופים ירוקים, פחות עומס במאצ׳ו פיצ׳ו ומזג אוויר מאוזן ברוב חלקי המדינה.",
            ],
          },
        ],
      },
      {
        id: "routes-cities",
        shortLabel: "מסלולים וערים",
        title: "מסלולים, האמזונס וערים מרכזיות",
        iconName: "Map",
        intro:
          "איך בונים מסלול חכם לפי גבול הכניסה שלכם, ומה מחכה בכל אזור מלימה ועד קוסקו והאמזונס.",
        subSections: [
          {
            id: "main-routes",
            originalHeading: "מפה והמסלול המרכזי לפי כיוון הגעה",
            summary:
              "המסלול הקלאסי נמשך 3-4 שבועות ומשתנה לפי המדינה שממנה נכנסתם לפרו.",
            bullets: [
              "כניסה בטיסה ללימה או מאקוודור/קולומביה: צפון פרו / הווארז ← לימה ← פאראקס ואיקה (וואקאצ׳ינה) ← נאסקה ← ארקיפה ← פונו ← קוסקו ומאצ׳ו פיצ׳ו.",
              "כניסה מדרום (מבוליביה או צ׳ילה, הגל העולה): פונו / ארקיפה ← קוסקו (מגיעים כבר מאוקלמים לגובה!) ← איקה ופאראקס ← לימה ← הווארז וצפונה.",
              "טיפ התאקלמות חשוב: אם נוחתים בלימה, אל תטוסו ישר להווארז או תעלו לטרק ביום הראשון בקוסקו. עלו בהדרגה דרך ארקיפה או העמק הקדוש.",
            ],
          },
          {
            id: "lima-center",
            originalHeading: "לימה ומרכז פרו (מהווארז ועד איקה)",
            summary:
              "גלישה וקולינריה בלימה, הלגונות הטורקיזיות של הווארז, וסקי חולות בדיונות של וואקאצ׳ינה.",
            bullets: [
              "לימה: התמקמו במיראפלורס (אזור פארק קנדי) או בראנקו הצבעונית. אל תפספסו סביצ׳ריות מקומיות, טיילת המצוקים ומופע המזרקות.",
              "הווארז (3,050 מ׳): יציאה ללגונה 69, לגונה פארון, קרחון פסטורורי, וטרק סנטה קרוז (4 ימים) או וואיוואש (8-10 ימים).",
              "פאראקס ואיקה: שייט לאיי בייסטאס ('גלאפגוס לעניים' עם אריות ים ופינגווינים) ונווה המדבר וואקאצ׳ינה עם באגי וגלישת חולות בשקיעה.",
            ],
          },
          {
            id: "south-north-peru",
            originalHeading: "דרום פרו (נאסקה, ארקיפה, פונו וקוסקו) וצפון פרו",
            summary:
              "הלב ההיסטורי של אימפריית האינקה בדרום, מול חופי הגלישה והמפלים הנסתרים של הצפון.",
            bullets: [
              "ארקיפה (העיר הלבנה, 2,335 מ׳): מנזר סנטה קטלינה, מדבריות המלח Salinas וקניון קולקה העצום עם תצפית הקונדורים.",
              "קוסקו והעמק הקדוש: שווקים צבעוניים, פיסאק, אויאנטאיטמבו, בריכות המלח במאראס, מאצ׳ו פיצ׳ו (להזמין כרטיס כניסה מראש!) וטרק הסלקנטאי.",
              "צפון פרו: חופי הגלישה של מנקורה ווואנצ׳אקו, צ׳אצ׳אפויאס ומפל גוקטה האדיר, וסנפלינג מפלים בטינגו מריה.",
            ],
            actionCard: {
              title: "הזמנת אטרקציות וטרקים בפרו אונליין - Entrada",
              badge: "ביטול חינם בעברית",
              description:
                "שריינו מראש טיולי יום בקוסקו, הר הצבעים, הומנטאי, באגי בוואקאצ׳ינה וסיורים בלימה עם שירות לקוחות בעברית.",
              ctaLabel: "לכל האטרקציות ב-Entrada",
              href: "https://www.entrada.co.il/",
              variant: "partner",
            },
          },
          {
            id: "amazonas-peru",
            originalHeading: "האמזונס בפרו - איזו שמורה לבחור?",
            summary:
              "השוואה מהירה בין 4 שערי הכניסה לג׳ונגל הפרואני לפי תקציב, חיות בר ונוחות הגעה.",
            bullets: [
              "איקיטוס ופקאיה סאמיריה (צפון): הגעה בטיסה מלימה, שיט על נהר האמזונס העצום, דולפינים ורודים ולודג׳ים עמוקים בג׳ונגל.",
              "פארק מאנו (יציאה מקוסקו): אחת השמורות העשירות בעולם במגוון ביולוגי. חוויה פראית ואותנטית מאוד.",
              "שמורת טאמבופטה / פוארטו מלדונדו: נגישה בטיסה קצרה או אוטובוס מקוסקו, לודג׳ים נוחים ותצפיות תוכים (Clay Licks) מרהיבות.",
            ],
          },
        ],
      },
      {
        id: "logistics-money",
        shortLabel: "לוגיסטיקה וכסף",
        title: "אשרות, כסף, סלולר ואפליקציות",
        iconName: "Wallet",
        intro:
          "כל הפרטים הפרקטיים שחוסכים מאות שקלים ותקלות בשדה התעופה ובכספומטים.",
        subSections: [
          {
            id: "visa-docs",
            originalHeading: "אשרות כניסה, מסמכים, חיסונים ושמירת חפצים",
            summary:
              "אין צורך בוויזה מראש לישראלים, אך חברות התעופה אוכפות הצגת כרטיס יציאה מפרו.",
            bullets: [
              "אשרת שהייה: דרכון בתוקף ל-6 חודשים לפחות מקבל בכניסה אוטומטית אישור ל-30 עד 90 יום.",
              "כרטיס יציאה: בנחיתה בטיסה לפרו חברת התעופה דורשת כרטיס יציאה בתוקף. אם המשך הטיול שלכם יבשתי וגמיש, השתמשו ב-FlyOut.",
              "שמירת חפצים 24/7 בשדה בלימה: זמינה בתיאום וואטסאפ ישיר למי שיוצא לטרקים או קופץ ליעד קצר.",
              "חיסונים: מומלץ להתייעץ במרפאת מטיילים לגבי חיסון קדחת צהובה (במיוחד לפני ירידה לאמזונס).",
            ],
            quickLinks: [
              {
                label: "שמירת חפצים 24/7 בשדה בלימה (וואטסאפ)",
                href: "https://wa.me/51922559112",
                isWhatsApp: true,
              },
            ],
            actionCard: {
              title: "צריכים כרטיס יציאה להצגה בצ׳ק-אין? FlyOut",
              badge: "חינם לחברי מוצ׳יקארד!",
              description:
                "הנפקת כרטיס יציאה תקין למייל תוך דקות עבור מעברי גבול וטיסות לדרום ומרכז אמריקה (חינם לחברי המועדון או 29 ₪).",
              ctaLabel: "הזמנת כרטיס יציאה ב-FlyOut",
              href: "https://www.flyout.co.il/",
              variant: "partner",
            },
          },
          {
            id: "money-banks",
            originalHeading: "מטבע, חלפנים וכספומטים ללא עמלה",
            summary:
              "איפה מושכים סול פרואני בלי עמלות כספומט מקומיות ואיך מקבלים 18% החזר מס.",
            bullets: [
              "סול פרואני (PEN): מומלץ להגיע עם שטרות דולר חדשים ונקיים לחלוטין מקמטים או קרעים (פרואנים קפדנים מאוד על מצב השטר).",
              "כספומטים ללא עמלה מקומית: Banco de la Nación (MultiRed) ו-BanBif (ללא עמלה עד 700 סול לכרטיס ויזה, בכפוף לתנאי הכרטיס מישראל).",
              "חלפנים מורשים: ברחובות מיראפלורס וקוסקו תזהו חלפנים הלובשים אפודים רשמיים, לצד בתי המרה מסודרים (Casas de Cambio).",
              "החזר מע״מ 18%: בקניות בחנויות המשתתפות ב-Global Blue (תקף לשוהים עד 60 יום) ניתן לבקש טופס Tax Free ולקבל החזר בשדה התעופה בלימה.",
            ],
            actionCard: {
              title: "כרטיס אשראי Max מוצ׳ילר - 1% עמלת מט״ח בלבד",
              badge: "0 ₪ דמי כרטיס · אינו תלוי במוצ׳יקארד",
              description:
                "1% עמלת גיהוץ ומשיכה במזומן + הטבת טרקלין דן/לה פרינה בנתב״ג. ברירת המחדל היא חיוב מיידי בחו״ל שלא תופס מסגרת אשראי בישראל.",
              ctaLabel: "להזמנת כרטיס Max מוצ׳ילר",
              href: "https://www.max.co.il/cards/muchiler",
              variant: "partner",
            },
          },
          {
            id: "cellular-apps-post",
            originalHeading: "סלולר (eSIM), אפליקציות מוניות/אוכל ודואר",
            summary:
              "איזו חברת סלולר קולטת הכי טוב בהרים, ואילו אפליקציות להוריד לפני הנחיתה.",
            bullets: [
              "סלולר מקומי: Claro ו-Movistar מובילות בכיסוי בערים ובדרכים; Bitel ו-Entel מציעות חבילות זולות. לנחיתה בראש שקט מומלץ להפעיל eSIM מראש.",
              "מוניות בטוחות: השתמשו ב-Uber, InDrive, Cabify או Yango (הימנעו מעצירת מוניות אקראיות ברחוב בלילה בלימה).",
              "משלוחי אוכל וסופר: PedidosYa, Rappi ו-Didi Food פעילות בכל הערים הגדולות.",
              "דואר הביתה: שירות הדואר הממשלתי SERPOST זמין למשלוח ציוד עודף או מזכרות לישראל.",
            ],
          },
        ],
      },
      {
        id: "transport-stays",
        shortLabel: "תחבורה ולינה",
        title: "אוטובוסים, מעברי גבול והמלצות לינה",
        iconName: "Bus",
        intro:
          "נסיעות לילה במיטות 180 מעלות והוסטלים בדוקים עם הנחות בלעדיות לחברי מוצ׳יקארד.",
        subSections: [
          {
            id: "buses-borders",
            originalHeading: "אוטובוסים בפרו ומעברי גבול (MuchiBus)",
            defaultOpen: true,
            summary:
              "רשת אוטובוסי הלילה בפרו מצוינת (מושבי Cama 160°-180°), וחוסכת לילות בהוסטל וטיסות פנימיות יקרות.",
            bullets: [
              "חברות מובילות ואמינות: Cruz del Sur, Civa (Excluciva), Oltursa ו-Movil Bus לקווים ארוכים (לימה-הווארז, איקה, ארקיפה, קוסקו).",
              "בחירת מושב ללילה: לנסיעות לילה ארוכות בהרים בחרו תמיד במחלקת Cama (קומה ראשונה) וקחו פליז חם לתיק היד.",
              "מעבר גבול פונו-קופקבנה: מעבר יבשתי פשוט לבוליביה לאורך אגם טיטיקקה בשעות היום.",
            ],
            actionCard: {
              title: "הזמנת אוטובוסים אונליין בפרו - MuchiBus",
              badge: "10% הנחה עם קופון MUCHIBUS10",
              description:
                "השוואת חברות, בחירת מושב מיטה (180°) וכרטיס דיגיטלי בנייד בלי לנסוע לטרמינל מראש, בשיתוף Bookaway.",
              ctaLabel: "חיפוש אוטובוסים ומעבורות בפרו (MuchiBus)",
              href: "https://muchibus.bookaway.com/?offer_id=34&aff_id=2490",
              couponCode: "MUCHIBUS10",
              variant: "partner",
            },
          },
          {
            id: "stays-recommendations",
            originalHeading: "לינה והוסטלים מומלצים - ריכוז המטיילים",
            summary:
              "עשרות הוסטלים, סוכנויות טיולים והסעות בלימה, קוסקו והווארז מעניקים 10%-25% הנחה לחברי מוצ׳יקארד.",
            bullets: [
              "לימה (פארק קנדי / מיראפלורס): Rivendell Hostel, The Secret Garden, The Point ושאטל שדה התעופה Quick Llama.",
              "קוסקו: סוכנויות ישראליות ומקומיות מובילות כמו תכל׳ס פרו, איווט (Ivi Tours) וורטיגו עם הנחות קבועות לטרקים.",
              "אובייקטיביות מלאה: כל העסקים נבחרו מהמלצות מטיילים בשטח ללא גביית עמלה מבעלי העסקים.",
            ],
            quickLinks: [
              {
                label: "חיפוש מלונות והוסטלים בפרו (Booking.com)",
                href: "https://www.booking.com/country/pe.he.html?aid=1902994",
              },
            ],
            actionCard: {
              title: "פתח את אינדקס ההנחות החי של פרו במוצ׳יקארד",
              badge: "85+ הטבות בפרו",
              description:
                "סנן לפי עיר (לימה, קוסקו, הווארז), בדוק אילו עסקים עונים בעברית ושלח הודעת וואטסאפ מוכנה בלחיצה.",
              ctaLabel: "לכל ההטבות בפרו",
              href: "/muchicard?country=peru",
              variant: "muchicard",
            },
          },
        ],
      },
      {
        id: "safety-medical",
        shortLabel: "בטיחות ורופא",
        title: "בטיחות בטרקים ורופא עד ההוסטל",
        iconName: "ShieldAlert",
        intro:
          "כללי מציל-חיים לטרקים בגובה רב, רופאים שמגיעים עד המיטה בהוסטל ואזהרות דיס-המלצה מהשטח.",
        subSections: [
          {
            id: "trek-safety",
            originalHeading: "כללי בטיחות ויציאה לטרקים בפרו",
            summary:
              "רכסי הווארז וקוסקו מדהימים אך מבודדים וגבוהים. שומרים על כללי הברזל ללא פשרות.",
            bullets: [
              "חוק ברזל: לעולם לא יוצאים לטרק עצמאי לבד! יוצאים בקבוצה של לפחות 3 מטיילים ומצטיידים במכשיר לווייני (כמו Magnus).",
              "מחלת גבהים (Soroche): הקדישו 2-3 ימי הסתגלות לפני מאמץ מעל 3,500 מ׳, שתו הרבה מים והצטיידו בכדורי אורמוקס לפי ייעוץ רפואי.",
              "גיבוי מסמכים וכסף: שמרו צילום דרכון בענן והשאירו כרטיס אשראי גיבוי נפרד מהארנק היומיומי.",
            ],
          },
          {
            id: "hostel-doctor",
            originalHeading: "רופא עד ההוסטל, רפואת שיניים ואזהרות דיס-המלצה",
            summary:
              "מענה רפואי מהיר 24/7 בוואטסאפ שמגיע עד החדר בהוסטל ומוכר על ידי חברות הביטוח.",
            bullets: [
              "רופא עד החדר: במקרה של חום, התייבשות או מחלת גבהים ניתן להזמין רופא מוסמך ישירות להוסטל בוואטסאפ עם קבלות מסודרות להחזר מלא מהביטוח.",
              "אזהרות קהילה: לפני הזמנת רופא פרטי בקוסקו בדקו ברשימת הדיס-המלצות המעודכנת שלנו.",
            ],
            quickLinks: [
              {
                label: "שירות רפואי בפיסאק והווארז (וואטסאפ)",
                href: "https://wa.me/51994332101",
                isWhatsApp: true,
              },
              {
                label: "רופא שיניים בלימה וקוסקו (וואטסאפ)",
                href: "https://wa.me/51982218670",
                isWhatsApp: true,
              },
            ],
            actionCard: {
              title: "אזהרת דיס-המלצה בקוסקו: ד״ר סנטיאגו",
              badge: "דיס-המלצה חמורה",
              description:
                "הצטברו דיווחים חוזרים של מטיילים בקוסקו על התנהלות בעייתית וחיובים חריגים אצל ד״ר סנטיאגו. מומלץ להזמין רק דרך השירות הבדוק (לימה, קוסקו, מאצ׳ו פיצ׳ו, פונו וארקיפה) או מוקד חברת הביטוח שלכם.",
              ctaLabel: "הזמנת רופא בדוק בוואטסאפ",
              href: "https://wa.me/51982861802",
              variant: "warning",
            },
          },
        ],
      },
      {
        id: "community-chabad",
        shortLabel: "קהילה וחב״ד",
        title: "קהילות וואטסאפ, בתי חב״ד וכשרות",
        iconName: "Users",
        intro:
          "להתחבר למטיילים שנמצאים עכשיו בשטח, למצוא שותפים לטרק ולדעת איפה מחכה ארוחת שישי חמה.",
        subSections: [
          {
            id: "whatsapp-communities",
            originalHeading: "קבוצות וואטסאפ ופייסבוק למטיילים בפרו",
            summary:
              "עדכוני אמת יומיומיים על חסימות כבישים, מזג אוויר בטרקים ומציאת שותפים.",
            bullets: [
              "חלוקה לפי יעדים: קבוצות הוואטסאפ של מוצ׳ילר מחולקות לפי מדינות (פרו, הווארז, קוסקו והגל העולה/יורד) ומתעדכנות מסביב לשעון.",
              "ערוץ עדכונים שקט: ערוץ הוואטסאפ הרשמי מרכז התראות חשובות בלי חפירות מיותרות.",
            ],
            quickLinks: [
              {
                label: "ערוץ העדכונים הרשמי של מוצ׳ילר",
                href: "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04",
                isWhatsApp: true,
              },
            ],
          },
          {
            id: "chabad-kosher",
            originalHeading: "בתי חב״ד וסופר כשר בפרו",
            summary:
              "מוקדי בית חם, סעודות שבת ומזון כשר בלימה, קוסקו, פיסאק והווארז.",
            bullets: [
              "בית חב״ד לימה: ממוקם באזור מיראפלורס/אורנטיה, מציע מסעדה כשרה, תפילות וסעודות שבת בהרשמה מראש.",
              "בית חב״ד קוסקו: מהגדולים והמפורסמים בדרום אמריקה - מסעדה חלבית/בשרית, אפיית חלות ומוקד מפגש מרכזי למטיילים.",
              "מוקדים עונתיים: בתי חב״ד נוספים פעילים בעמק הקדוש (פיסאק) ובהווארז בשיא עונת הטרקים.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "brazil",
    legacyUrl: "/brazil/brazil.html",
    nameHe: "ברזיל",
    nameEn: "Brazil",
    flag: "🇧🇷",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    tagline:
      "חופים טרופיים, ריו דה ז׳נרו, איליה גרנג׳י, מורו דה סאו פאולו, סלבדור והקרנבל הגדול בעולם (2027).",
    heroPalette: "amazon",
    bestSeason: "נובמבר-מרץ (קיץ וקרנבל) • כל השנה בצפון-מזרח",
    shortSeason: "נוב׳-מרץ (קיץ וקרנבל)",
    currencyName: "ריאל ברזילאי",
    currencyCode: "BRL",
    visaSummary:
      "90 יום ללא צורך בוויזה לישראלים • מומלץ להנפיק מספר CPF להזמנות מקומיות וטיסות פנים",
    whatsappGroupUrl: "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04",
    benefitsCount: 110,
    isFullGuideReady: false,
    lastUpdated: "דצמבר 2026",
    highlights: [
      "ריו דה ז׳נרו ומצעד המנצחות",
      "קרנבל 2027 בסלבדור, ריו ופלוריאנופוליס",
      "מורו דה סאו פאולו ואיטקרה",
      "מפלי האיגואסו והפנטנאל",
    ],
    chapters: [],
  },
  {
    slug: "argentina",
    legacyUrl: "/argentina/argentinamain.html",
    nameHe: "ארגנטינה",
    nameEn: "Argentina",
    flag: "🇦🇷",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    tagline:
      "מהשדרות האירופאיות והבשר של בואנוס איירס ועד הקרחונים ופסגות פטגוניה בברילוצ׳ה, אל צ׳אלטן ואושואיה.",
    heroPalette: "patagonia",
    bestSeason: "נובמבר-מרץ (פטגוניה והדרום) • כל השנה בבואנוס איירס ואיגואסו",
    shortSeason: "נוב׳-מרץ (פטגוניה)",
    currencyName: "פזו ארגנטינאי",
    currencyCode: "ARS",
    visaSummary: "90 יום ללא ויזה • מומלץ להתעדכן בשער הדולר הכחול / אשראי",
    whatsappGroupUrl: "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04",
    benefitsCount: 95,
    isFullGuideReady: false,
    lastUpdated: "דצמבר 2026",
    highlights: [
      "בואנוס איירס והוסטלים ישראליים",
      "ברילוצ׳ה והקארטרה אוסטרל (הנחות השכרת רכב)",
      "הקרחון המתנפץ באל קלפטה וטרקים באל צ׳אלטן",
      "סוף העולם באושואיה",
    ],
    chapters: [],
  },
  {
    slug: "colombia",
    legacyUrl: "/colombia/colombia.html",
    nameHe: "קולומביה",
    nameEn: "Colombia",
    flag: "🇨🇴",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    tagline:
      "מוזיקת סלסה, חופי הקריביים של סנטה מרתה וקרטחנה, מדיין התוססת, גואטפה וחוות הקפה של סלנטו.",
    heroPalette: "caribbean",
    bestSeason: "דצמבר-מרץ ויוני-אוגוסט (עונות יבשות יותר)",
    shortSeason: "דצמ׳-מרץ · יוני-אוג׳",
    currencyName: "פזו קולומביאני",
    currencyCode: "COP",
    visaSummary: "90 יום בכניסה + מילוי טופס Check-Mig אונליין לפני הטיסה",
    whatsappGroupUrl: "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04",
    benefitsCount: 90,
    isFullGuideReady: false,
    lastUpdated: "דצמבר 2026",
    highlights: [
      "מדיין וגואטפה",
      "פארק טיירונה, פלומינו והעיר האבודה",
      "קרטחנה ואיי רוסאריו",
      "סלנטו ועמק הקוקורה",
    ],
    chapters: [],
  },
  {
    slug: "mexico",
    legacyUrl: "/mexico/mexmain.html",
    nameHe: "מקסיקו",
    nameEn: "Mexico",
    flag: "🇲🇽",
    region: "central-america",
    regionLabel: "מרכז אמריקה",
    tagline:
      "סנוטות שקופות וחופים לבנים בריביירה מאיה, איסלה מוחרס, טולום, סן קריסטובל ופוארטו אסקונדידו.",
    heroPalette: "pacific",
    bestSeason: "נובמבר-מאי (יבש ונעים בחופים)",
    shortSeason: "נוב׳-מאי (יבש)",
    currencyName: "פזו מקסיקני",
    currencyCode: "MXN",
    visaSummary: "עד 180 יום בכניסה עם הצגת כרטיס יציאה והזמנת לינה",
    whatsappGroupUrl: "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04",
    benefitsCount: 65,
    isFullGuideReady: false,
    lastUpdated: "דצמבר 2026",
    highlights: [
      "קנקון, איסלה מוחרס ופלאיה דל כרמן",
      "טולום, בקלאר והסנוטות",
      "סן קריסטובל דה לאס קאסאס",
      "גלישה בפוארטו אסקונדידו ואואחקה",
    ],
    chapters: [],
  },
  {
    slug: "nicaragua",
    legacyUrl: "/nicaragua/nica.html",
    nameHe: "ניקרגואה",
    nameEn: "Nicaragua",
    flag: "🇳🇮",
    region: "central-america",
    regionLabel: "מרכז אמריקה",
    tagline:
      "גלישת הרי געש בליאון, האי אומטפה, מסיבות החוף של סן חואן דל סור ואיי התירס הקריביים.",
    heroPalette: "volcano",
    bestSeason: "נובמבר-אפריל (העונה היבשה וגלי הגלישה)",
    shortSeason: "נוב׳-אפר׳ (יבש)",
    currencyName: "קורדובה ניקרגואית",
    currencyCode: "NIO",
    visaSummary: "90 יום (אמנת CA-4) + אגרת כניסה של כ-10$ בגבול",
    whatsappGroupUrl: "https://whatsapp.com/channel/0029VaJj0X7Fi8xk9SazhZ04",
    benefitsCount: 45,
    isFullGuideReady: false,
    lastUpdated: "דצמבר 2026",
    highlights: [
      "ליאון וגלישת וולקנו בורדינג",
      "האי אומטפה",
      "סן חואן דל סור ופופויו",
      "גרנדה הקולוניאלית",
    ],
    chapters: [],
  },
];

export const ALL_LATAM_DESTINATIONS: Record<string, UnseededCountryMeta> = {
  bolivia: {
    slug: "bolivia",
    nameHe: "בוליביה",
    nameEn: "Bolivia",
    flag: "🇧🇴",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    legacyUrl: "/bolivia/boliviamain.html",
    heroPalette: "andes",
    tagline:
      "המדינה הגבוהה והפראית ביבשת - מדבר המלח סאלאר דה אויוני, רכיבת אופניים בדרך המוות וג׳ונגל רורנבקה.",
    highlights: [
      "סאלאר דה אויוני וסיור ה-3 ימים",
      "דרך המוות מלה פאז לקורויקו",
      "אגם טיטיקקה ואי השמש (קופקבנה)",
      "הג׳ונגל והפמפס של רורנבקה",
    ],
  },
  chile: {
    slug: "chile",
    nameHe: "צ׳ילה",
    nameEn: "Chile",
    flag: "🇨🇱",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    legacyUrl: "/chile/chilemain.html",
    heroPalette: "patagonia",
    tagline:
      "ממדבר אטקאמה הצחיח בצפון ועד הקארטרה אוסטרל, טורס דל פיינה וארץ האש בדרום.",
    highlights: [
      "סן פדרו דה אטקאמה ועמק הירח",
      "טורס דל פיינה (טרק W ו-O)",
      "הקארטרה אוסטרל ומרבל קייבס",
      "פוקון, סנטיאגו וולפראיסו",
    ],
  },
  ecuador: {
    slug: "ecuador",
    nameHe: "אקוודור",
    nameEn: "Ecuador",
    flag: "🇪🇨",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    legacyUrl: "/ecuador/ecuador.html",
    heroPalette: "volcano",
    tagline:
      "הרי געש מושלגים באנדים, לגונת קילוטואה, ספורט אתגרי בבניוס ושער היציאה לאמזונס ולגלאפגוס.",
    highlights: [
      "לגונת קילוטואה וטבעת הקילוטואה",
      "בניוס - אומגות, קניונינג ומעיינות חמים",
      "קיטו, אוטאבאלו והר הגעש קוטופקסי",
      "אמזונס (טנה וקויבנו) ומונטניטה",
    ],
  },
  galapagos: {
    slug: "galapagos",
    nameHe: "איי גלאפגוס",
    nameEn: "Galapagos Islands",
    flag: "🇪🇨",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    legacyUrl: "/extra/galapagos.html",
    heroPalette: "pacific",
    tagline:
      "שמורת טבע נדירה בלב האוקיינוס השקט - שחייה עם אריות ים, צבי ענק, איגואנות ימיות וצלילות עולם.",
    highlights: [
      "סנטה קרוז, איסבלה וסן קריסטובל",
      "שנורקלינג ב-Los Túneles ו-Kicker Rock",
      "צפייה בצבי ענק ופינגווינים בקו המשווה",
    ],
  },
  uruguay: {
    slug: "uruguay",
    nameHe: "אורוגוואי",
    nameEn: "Uruguay",
    flag: "🇺🇾",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    legacyUrl: "/uruguay/uruguay.html",
    heroPalette: "pacific",
    tagline:
      "חופים רגועים, עיירות קולוניאליות וכפרי דייגים קסומים במרחק מעבורת קצרה מבואנוס איירס.",
    highlights: [
      "קאבו פולוניו - כפר ללא חשמל בין דיונות",
      "פונטה דל דיאבלו ופונטה דל אסטה",
      "קולוניה דל סקרמנטו ומונטווידאו",
    ],
  },
  paraguay: {
    slug: "paraguay",
    nameHe: "פרגוואי",
    nameEn: "Paraguay",
    flag: "🇵🇾",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    legacyUrl: "/extra/paraguay.html",
    heroPalette: "amazon",
    tagline:
      "תחנה אותנטית וזולה בלב היבשת - מעבר נוח מאיגואסו, תרבות הגוארני ושמורות טבע בתוליות.",
    highlights: [
      "אסונסיון וסכר איטייפו",
      "שרידי המיסיון הישועי בטרינידד",
      "שמורת הפנטנאל והצ׳אקו הפרגוואי",
    ],
  },
  venezuela: {
    slug: "venezuela",
    nameHe: "ונצואלה",
    nameEn: "Venezuela",
    flag: "🇻🇪",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    legacyUrl: "/extra/venezuela.html",
    heroPalette: "caribbean",
    tagline:
      "נופים אדירים מהר רוריימה ומפלי אנחל הגבוהים בעולם ועד האיים הקריביים של לוס רוקס.",
    highlights: [
      "מפלי אנחל בפארק קנאימה",
      "טרק הר רוריימה",
      "ארכיפלג לוס רוקס וחופי מרידה",
    ],
  },
  antarctica: {
    slug: "antarctica",
    nameHe: "אנטארקטיקה",
    nameEn: "Antarctica",
    flag: "🇦🇶",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    legacyUrl: "/extra/antarctica.html",
    heroPalette: "patagonia",
    tagline:
      "הפלגות שובר-קרח מהדקה ה-90 מאושואיה אל יבשת הקרח - פינגווינים, לווייתנים וקרחוני ענק.",
    highlights: [
      "יציאה מאושואיה וחציית מעבר דרייק",
      "מושבות פינגווינים ושייט בקיאקים בין קרחונים",
      "אי פטרמן, פורט לוקרוי וערוץ למאייר",
    ],
  },
  suriname: {
    slug: "suriname",
    nameHe: "סורינאם",
    nameEn: "Suriname",
    flag: "🇸🇷",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    legacyUrl: "/extra/suriname.html",
    heroPalette: "amazon",
    tagline:
      "יערות גשם עבותים ואדריכלות הולנדית צבעונית בפרמריבו, יעד הרפתקני בצפון-מזרח היבשת.",
    highlights: [
      "העיר העתיקה של פרמריבו (אונסק״ו)",
      "שמורת הטבע Brownsberg ונהר סורינאם",
      "קן צבי הים הענקיים בגליבי",
    ],
  },
  guyana: {
    slug: "guyana",
    nameHe: "גיאנה",
    nameEn: "Guyana",
    flag: "🇬🇾",
    region: "south-america",
    regionLabel: "דרום אמריקה",
    legacyUrl: "/extra/guyana.html",
    heroPalette: "amazon",
    tagline:
      "ארץ של נהרות פראיים, סוואנות ויערות גשם, כולל מפלי קאייטור העצומים בלב הג׳ונגל.",
    highlights: [
      "מפלי קאייטור (Kaieteur Falls)",
      "יערות הגשם של Iwokrama",
      "ג׳ורג׳טאון והשוק המקומי של סטברוק",
    ],
  },
  guatemala: {
    slug: "guatemala",
    nameHe: "גואטמלה",
    nameEn: "Guatemala",
    flag: "🇬🇹",
    region: "central-america",
    regionLabel: "מרכז אמריקה",
    legacyUrl: "/guatemala/gmain.html",
    heroPalette: "volcano",
    tagline:
      "תרבות מאיה חיה, טיפוס על הרי געש פעילים באנטיגואה, אגם אטיטלן והבריכות של סמוק שמפיי.",
    highlights: [
      "אנטיגואה וטיפוס להר הגעש אקטננגו",
      "אגם אטיטלן (סן פדרו וסן מרקוס)",
      "סמוק שמפיי ועתיקות המאיה בטיקאל",
      "חופי גלישה באל פארדון",
    ],
  },
  "costa-rica": {
    slug: "costa-rica",
    nameHe: "קוסטה ריקה",
    nameEn: "Costa Rica",
    flag: "🇨🇷",
    region: "central-america",
    regionLabel: "מרכז אמריקה",
    legacyUrl: "/costarica/costa.html",
    heroPalette: "amazon",
    tagline:
      "Pura Vida אמיתי - שמורות טבע ירוקות, עצלנים, גלישת גלים בסנטה תרזה ואומגות במונטה ורדה.",
    highlights: [
      "סנטה תרזה, נוזרה וחופי ניקויה",
      "הר הגעש ארנל (לה פורטונה) ומעיינות חמים",
      "יערות העננים של מונטה ורדה",
      "פארק מנואל אנטוניו וקורקובאדו",
    ],
  },
  panama: {
    slug: "panama",
    nameHe: "פנמה",
    nameEn: "Panama",
    flag: "🇵🇦",
    region: "central-america",
    regionLabel: "מרכז אמריקה",
    legacyUrl: "/panama/panamamain.html",
    heroPalette: "caribbean",
    tagline:
      "הגשר שבין דרום למרכז אמריקה - איי סן בלאס הבתוליים, בוקאס דל טורו והגלישה בפלאיה ונאו.",
    highlights: [
      "הפלגה בין קולומביה לפנמה דרך איי סן בלאס",
      "מסיבות וצלילות בבוקאס דל טורו",
      "פלאיה ונאו - כפר הגולשים הישראלי",
      "תעלת פנמה ובוקט בהרים",
    ],
  },
  cuba: {
    slug: "cuba",
    nameHe: "קובה",
    nameEn: "Cuba",
    flag: "🇨🇺",
    region: "central-america",
    regionLabel: "מרכז אמריקה והקריביים",
    legacyUrl: "/extra/cuba.html",
    heroPalette: "caribbean",
    tagline:
      "מסע בזמן של מכוניות קלאסיות, מוזיקת סלסה ברחובות הוואנה, עמק ויניאלס וחופי טרינידד.",
    highlights: [
      "הוואנה העתיקה והמאלקון",
      "עמק ויניאלס ומטעי הטבק",
      "טרינידד הקולוניאלית וחוף אנקון",
      "וראדרו וקאיו קוקו",
    ],
  },
  belize: {
    slug: "belize",
    nameHe: "בליז",
    nameEn: "Belize",
    flag: "🇧🇿",
    region: "central-america",
    regionLabel: "מרכז אמריקה",
    legacyUrl: "/muchicard-ca/central.html",
    heroPalette: "pacific",
    tagline:
      "איי קי קולקר הנינוחים, שונית האלמוגים השנייה בגודלה בעולם והחור הכחול הגדול.",
    highlights: [
      "קי קולקר (Go Slow) ושייט לקטמרן",
      "שנורקלינג ב-Hol Chan עם כרישי אחות",
      "החור הכחול הגדול וסן איגנסיו",
    ],
  },
  honduras: {
    slug: "honduras",
    nameHe: "הונדורס",
    nameEn: "Honduras",
    flag: "🇭🇳",
    region: "central-america",
    regionLabel: "מרכז אמריקה",
    legacyUrl: "/muchicard-ca/central.html",
    heroPalette: "pacific",
    tagline:
      "בירת קורסי הצלילה הזולים בעולם באי אוטילה, לצד רואטאן ועתיקות המאיה בקופאן.",
    highlights: [
      "האי אוטילה - קורסי צלילה (Open Water)",
      "רואטאן וחופי הים הקריבי",
      "עתיקות המאיה בקופאן ואגם יוחואה",
    ],
  },
  "el-salvador": {
    slug: "el-salvador",
    nameHe: "אל סלבדור",
    nameEn: "El Salvador",
    flag: "🇸🇻",
    region: "central-america",
    regionLabel: "מרכז אמריקה",
    legacyUrl: "/muchicard-ca/central.html",
    heroPalette: "volcano",
    tagline:
      "המדינה הקטנה והבטוחה של מרכז אמריקה - גלים מושלמים באל טונקו, הרי געש וכפרי קפה.",
    highlights: [
      "אל טונקו ואל זונטה - גלישה ושקיעות",
      "הר הגעש סנטה אנה ואגם קואטפקה",
      "מסלול הפרחים (Ruta de las Flores)",
    ],
  },
  "dominican-republic": {
    slug: "dominican-republic",
    nameHe: "הרפובליקה הדומיניקנית",
    nameEn: "Dominican Republic",
    flag: "🇩🇴",
    region: "central-america",
    regionLabel: "מרכז אמריקה והקריביים",
    legacyUrl: "/extra/dominican-republic.html",
    heroPalette: "caribbean",
    tagline:
      "חופי דקלים לבנים, קייטסרפינג בקברטה, לווייתנים בסמנה וג׳ונגל פראי בלב הקריביים.",
    highlights: [
      "חצי האי סמנה וחופי לאס טרנאס",
      "קברטה - בירת הגלישה והקייט",
      "פונטה קאנה, סאונה וסנטו דומינגו",
    ],
  },
  jamaica: {
    slug: "jamaica",
    nameHe: "ג׳מייקה",
    nameEn: "Jamaica",
    flag: "🇯🇲",
    region: "central-america",
    regionLabel: "מרכז אמריקה והקריביים",
    legacyUrl: "/extra/jamaica.html",
    heroPalette: "caribbean",
    tagline:
      "רגאיי, מפלים טורקיזיים בהרים הכחולים וחופי השקיעה הארוכים של נגריל.",
    highlights: [
      "חופי נגריל וצוקי הקפיצה ב-Rick's Cafe",
      "ההרים הכחולים וקפה בלו מאונטיין",
      "מוזיאון בוב מארלי בקינגסטון ומפלי דן",
    ],
  },
  "puerto-rico": {
    slug: "puerto-rico",
    nameHe: "פוארטו ריקו",
    nameEn: "Puerto Rico",
    flag: "🇵🇷",
    region: "central-america",
    regionLabel: "מרכז אמריקה והקריביים",
    legacyUrl: "/extra/puerto-rico.html",
    heroPalette: "caribbean",
    tagline:
      "סמטאות צבעוניות בסן חואן העתיקה, יער הגשם אל יונקה ומפרצים זוהרים בלילה.",
    highlights: [
      "סן חואן העתיקה והמבצרים",
      "מפרץ הביו-לומינסנציה בווייקס",
      "יער הגשם אל יונקה וחופי רינקון",
    ],
  },
  bahamas: {
    slug: "bahamas",
    nameHe: "איי בהאמה",
    nameEn: "The Bahamas",
    flag: "🇧🇸",
    region: "central-america",
    regionLabel: "מרכז אמריקה והקריביים",
    legacyUrl: "/extra/bahamas.html",
    heroPalette: "caribbean",
    tagline:
      "מעל 700 איים של מי טורקיז צלולים, אקסומה, כרישים ושחייה עם חזירים בים.",
    highlights: [
      "איי אקסומה וחוף החזירים השוחים",
      "נאסאו ואי גן עדן",
      "צלילות ושנורקלינג באנדרוס",
    ],
  },
};
