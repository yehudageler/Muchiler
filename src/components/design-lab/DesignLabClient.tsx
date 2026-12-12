"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Menu,
  Monitor,
  Search,
  Smartphone,
  Tag,
  TriangleAlert,
} from "lucide-react";

/* ==========================================================================
   Themes — scoped CSS variables only. Nothing here touches :root.
   ========================================================================== */

type ThemeId = "current" | "1" | "2" | "3";
type Vars = Record<string, string>;

interface Theme {
  id: ThemeId;
  name: string;
  fonts: string;
  vars: Vars;
  why: string[];
  when: string[];
}

const FONT_RUBIK = `var(--font-rubik), var(--font-heebo), Arial, sans-serif`;
const FONT_HEEBO = `var(--font-heebo), Arial, Helvetica, sans-serif`;

const CURRENT_VARS: Vars = {
  "--background": "#ffffff",
  "--surface": "#eaf2f8",
  "--surface-subtle": "#eef2f6",
  "--card": "#ffffff",
  "--card-edge": "#d2e0ec",
  "--foreground": "#14191f",
  "--heading": "#0e2436",
  "--muted-foreground": "#525e6b",
  "--primary": "#0e5a8a",
  "--primary-hover": "#0a466d",
  "--primary-foreground": "#ffffff",
  "--accent": "#e8bc4a",
  "--accent-foreground": "#0e2436",
  "--accent-soft": "#fdf7e6",
  "--strip-ink": "#7a5607",
  "--strip-border": "#edd79b",
  "--vip-bg": "#0e2436",
  "--vip-accent": "#e8bc4a",
  "--vip-accent-fg": "#0e2436",
  "--vip-text": "#ffffff",
  "--vip-muted": "#c3d0dc",
  "--vip-border": "#3f5f78",
  "--plate": "#ffffff",
  "--danger": "#c42b2b",
  "--success": "#1b5e3f",
  "--hairline": "#e2e8f0",
  "--discount-soft": "#fdf7e6",
  "--discount-ink": "#7a5607",
  "--numeral": "#0e5a8a",
  "--f-display": FONT_RUBIK,
  "--f-body": FONT_HEEBO,
  "--f-h3": FONT_RUBIK,
  "--w-display": "700",
  "--lh-display": "1.15",
  "--ls-display": "-0.015em",
  "--r-card": "12px",
  "--r-ctl": "10px",
  "--r-tile": "8px",
  "--r-vip": "16px",
  "--shadow-card": "0 1px 3px rgba(14,36,54,0.04)",
  "--shadow-hover": "0 4px 12px rgba(20,25,31,0.07)",
  "--header-bg": "#ffffff",
  "--header-border": "1px solid #e2e8f0",
  "--ib-bg": "#eaf2f8",
  "--ib-border": "1px solid #d2e0ec",
  "--ib-radius": "12px",
  "--blaze-w": "100%",
  "--blaze-h": "0px",
  "--blaze-bg": "#0e5a8a",
  "--blaze-r": "0px",
  "--nav-active": "#0e5a8a",
  "--nav-active-bg": "#eef5fa",
  "--join-bg": "#0e5a8a",
  "--join-fg": "#ffffff",
  "--join-radius": "10px",
};

const THEMES: Record<ThemeId, Theme> = {
  current: {
    id: "current",
    name: "העיצוב הנוכחי",
    fonts: "Rubik / Heebo",
    vars: CURRENT_VARS,
    why: [
      "מוכר למי שכבר מכיר את האתר, ואין עבודת מעבר.",
      "משפחת הכחול עקבית בכל המסכים.",
    ],
    when: [
      "המסגרות בחוזק 1.34:1 בלבד — בשמש של האנדים הן פשוט נעלמות.",
      "אותו כחול עושה הכול: רקע, פס, צ׳יפ וכפתור. התוצאה היא ים של קופסאות כחולות.",
      "שני גופנים גאומטריים כמעט זהים, ולכן אין לכותרות קול משלהן.",
      "פס צהוב חוזר על כל כרטיס, ולכן כפתור ההצטרפות לא בולט.",
    ],
  },
  "1": {
    id: "1",
    name: "אדמה ואינדיגו",
    fonts: "Frank Ruhl Libre / Heebo",
    vars: {
      ...CURRENT_VARS,
      "--background": "#fbf8f3",
      "--surface": "#f3ece1",
      "--surface-subtle": "#ebe2d4",
      "--card": "#ffffff",
      "--card-edge": "#8a7a68",
      "--foreground": "#2a211b",
      "--heading": "#1c1510",
      "--muted-foreground": "#665849",
      "--primary": "#2f3f7a",
      "--primary-hover": "#232f5e",
      "--primary-foreground": "#ffffff",
      "--accent": "#b04e26",
      "--accent-foreground": "#ffffff",
      "--accent-soft": "#f9ece4",
      "--vip-bg": "#2b1f18",
      "--vip-accent": "#d9a845",
      "--vip-accent-fg": "#2b1f18",
      "--vip-muted": "#e3d6c6",
      "--vip-border": "#7d6a58",
      "--plate": "#fbf8f3",
      "--danger": "#b42318",
      "--success": "#23633f",
      "--hairline": "#e4d9c8",
      "--numeral": "#b04e26",
      "--f-display": `var(--font-frank-ruhl), "Frank Ruhl Libre", Georgia, serif`,
      "--f-body": FONT_HEEBO,
      "--f-h3": FONT_HEEBO,
      "--w-display": "900",
      "--lh-display": "1.12",
      "--ls-display": "0",
      "--r-card": "10px",
      "--r-ctl": "8px",
      "--r-tile": "6px",
      "--r-vip": "14px",
      "--shadow-card": "none",
      "--shadow-hover": "0 6px 18px -10px rgba(43,31,24,0.25)",
      "--header-bg": "#fbf8f3",
      "--header-border": "1px solid #e4d9c8",
      "--ib-bg": "transparent",
      "--ib-border": "1px solid transparent",
      "--ib-radius": "8px",
      "--blaze-w": "100%",
      "--blaze-h": "2px",
      "--blaze-bg": "#2f3f7a",
      "--blaze-r": "0px",
      "--nav-active": "#2f3f7a",
      "--nav-active-bg": "transparent",
      "--join-bg": "#2b1f18",
      "--join-fg": "#d9a845",
      "--join-radius": "8px",
    },
    why: [
      "הכי יוקרתי ואמין מבין השלושה — נראה כמו מותג מסעות ותיק, לא כמו אפליקציית סטארט־אפ.",
      "הצבעים החמים (חול, אספרסו, נחושת) מדברים עם החמור והתיק שבלוגו, והלוגו סוף סוף מרגיש בבית.",
      "התלוש בצד הכרטיס מראה את אחוז ההנחה בגדול, בלי פס צהוב שחוזר על עצמו.",
    ],
    when: [
      "גופן עם סריפים פחות חד בגדלים קטנים, ולכן הוא שמור לכותרות גדולות בלבד.",
      "מרגיש מגזיני ורגוע, עם פחות אנרגיה צעירה והרפתקנית.",
      "האינדיגו מחליף את הכחול הנוכחי — שינוי שמורגש למי שמכיר את האתר.",
    ],
  },
  "2": {
    id: "2",
    name: "שלטי שביל",
    fonts: "Suez One / IBM Plex Sans Hebrew",
    vars: {
      ...CURRENT_VARS,
      "--background": "#f4f3ee",
      "--surface": "#ffffff",
      "--surface-subtle": "#e9e8e0",
      "--card": "#ffffff",
      "--card-edge": "#7a786d",
      "--foreground": "#1c1e1a",
      "--heading": "#14211a",
      "--muted-foreground": "#585b53",
      "--primary": "#1e5a3c",
      "--primary-hover": "#164530",
      "--primary-foreground": "#ffffff",
      "--accent": "#e0661b",
      "--accent-foreground": "#1c1e1a",
      "--accent-soft": "#e5efe8",
      "--vip-bg": "#142019",
      "--vip-accent": "#e8a33d",
      "--vip-accent-fg": "#142019",
      "--vip-muted": "#b7c4bb",
      "--vip-border": "#5e7a6a",
      "--plate": "#ffffff",
      "--danger": "#b42318",
      "--success": "#1e5a3c",
      "--hairline": "#dddbd1",
      "--numeral": "#1e5a3c",
      "--f-display": `var(--font-suez-one), "Suez One", Georgia, serif`,
      "--f-body": `var(--font-ibm-plex), "IBM Plex Sans Hebrew", Arial, sans-serif`,
      "--f-h3": `var(--font-ibm-plex), "IBM Plex Sans Hebrew", Arial, sans-serif`,
      "--w-display": "400",
      "--lh-display": "1.15",
      "--ls-display": "0",
      "--r-card": "6px",
      "--r-ctl": "6px",
      "--r-tile": "4px",
      "--r-vip": "10px",
      "--shadow-card": "0 2px 0 #7a786d",
      "--shadow-hover": "0 2px 0 #7a786d",
      "--header-bg": "#ffffff",
      "--header-border": "2px solid #14211a",
      "--ib-bg": "#ffffff",
      "--ib-border": "1px solid #7a786d",
      "--ib-radius": "6px",
      "--blaze-w": "24px",
      "--blaze-h": "4px",
      "--blaze-bg": "#e0661b",
      "--blaze-r": "0px",
      "--nav-active": "#14211a",
      "--nav-active-bg": "transparent",
      "--join-bg": "#1e5a3c",
      "--join-fg": "#ffffff",
      "--join-radius": "6px",
    },
    why: [
      "הכי קריא בשמש חזקה בהרי האנדים: גבולות חזקים, גופן גוף טכני וברור, בלי צללים מטושטשים.",
      "מרגיש אותנטי לעולם התרמילאים — שילוט שבילים, מפות וציוד. ייחודי מאוד ולא תבנית גנרית.",
      "רשימת ההטבות בשורות (ולא 12 קופסאות) מכניסה יותר הטבות למסך הטלפון.",
    ],
    when: [
      "פחות פרימיום — יכול להיראות פונקציונלי מדי למי שמחפש תחושת מועדון יוקרתי.",
      "Suez One כבד, ובכותרות ארוכות הוא עלול להרגיש צעקני.",
      "הירוק כצבע ראשי מתרחק מהכחול שמזוהה היום עם מוצ׳ילר.",
    ],
  },
  "3": {
    id: "3",
    name: "אגם וענן",
    fonts: "Fredoka / Assistant",
    vars: {
      ...CURRENT_VARS,
      "--background": "#ffffff",
      "--surface": "#f0f4f2",
      "--surface-subtle": "#e2ebe7",
      "--card": "#ffffff",
      "--card-edge": "#72837d",
      "--foreground": "#172126",
      "--heading": "#0b2b33",
      "--muted-foreground": "#51616a",
      "--primary": "#0b5f6b",
      "--primary-hover": "#084953",
      "--primary-foreground": "#ffffff",
      "--accent": "#8ccfee",
      "--accent-foreground": "#0b2b33",
      "--accent-soft": "#fbf1dc",
      "--vip-bg": "#0b2b33",
      "--vip-accent": "#f0c987",
      "--vip-accent-fg": "#0b2b33",
      "--vip-muted": "#b9cdd2",
      "--vip-border": "#4f7a85",
      "--plate": "#ffffff",
      "--danger": "#c0362c",
      "--success": "#1f7a4d",
      "--hairline": "#dbe4e0",
      "--discount-soft": "#fbf1dc",
      "--discount-ink": "#5a3d0a",
      "--numeral": "#0b2b33",
      "--f-display": `var(--font-fredoka), "Fredoka", Arial, sans-serif`,
      "--f-body": `var(--font-assistant), "Assistant", Arial, sans-serif`,
      "--f-h3": `var(--font-assistant), "Assistant", Arial, sans-serif`,
      "--w-display": "700",
      "--lh-display": "1.15",
      "--ls-display": "0",
      "--r-card": "16px",
      "--r-ctl": "12px",
      "--r-tile": "12px",
      "--r-vip": "20px",
      "--shadow-card": "0 6px 20px -8px rgba(11,43,51,0.18)",
      "--shadow-hover": "0 10px 28px -10px rgba(11,43,51,0.24)",
      "--header-bg": "#ffffff",
      "--header-border": "1px solid #dbe4e0",
      "--ib-bg": "#ffffff",
      "--ib-border": "1px solid #72837d",
      "--ib-radius": "999px",
      "--blaze-w": "32px",
      "--blaze-h": "4px",
      "--blaze-bg": "#8ccfee",
      "--blaze-r": "999px",
      "--nav-active": "#0b5f6b",
      "--nav-active-bg": "transparent",
      "--join-bg": "#0b5f6b",
      "--join-fg": "#ffffff",
      "--join-radius": "999px",
    },
    why: [
      "השינוי הכי בטוח: שומר על משפחת הכחול שמזוהה היום עם מוצ׳ילר, אבל חם, ירקרק וטבעי במקום כחול בית חולים.",
      "ידידותי ומזמין — מתאים לקהל צעיר ולתחושת קהילה ומועדון חברים.",
      "הכי קל להטמעה מהקוד הקיים: מבנה זהה, החלפת טוקנים וגופנים.",
    ],
    when: [
      "פחות ייחודי — עלול להיראות כמו עוד אפליקציה נחמדה, פחות סמכות מספר 1.",
      "פינות מעוגלות וצללים רכים קרובים לסגנון גנרי אם לא מקפידים על איפוק.",
      "Assistant דק יחסית, ולכן חייבים להקפיד על משקלים בשמש חזקה.",
    ],
  },
};

const THEME_ORDER: ThemeId[] = ["current", "1", "2", "3"];

function parseTheme(v: string | null | undefined): ThemeId {
  return v === "current" || v === "1" || v === "2" || v === "3" ? v : "1";
}

/* ==========================================================================
   WCAG contrast
   ========================================================================== */

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

interface Check {
  label: string;
  a: string;
  b: string;
  min: number;
}

const SWATCHES: { role: string; token: string; checks: Check[] }[] = [
  { role: "רקע הדף", token: "--background", checks: [{ label: "טקסט גוף", a: "--foreground", b: "--background", min: 4.5 }] },
  { role: "משטח לאזורי כרטיסים", token: "--surface", checks: [{ label: "טקסט גוף", a: "--foreground", b: "--surface", min: 4.5 }] },
  {
    role: "מסגרת שדות וכרטיסים",
    token: "--card-edge",
    checks: [
      { label: "על כרטיס לבן", a: "--card-edge", b: "--card", min: 3 },
      { label: "על משטח", a: "--card-edge", b: "--surface", min: 3 },
    ],
  },
  { role: "כותרות", token: "--heading", checks: [{ label: "על הרקע", a: "--heading", b: "--background", min: 4.5 }] },
  { role: "טקסט משני", token: "--muted-foreground", checks: [{ label: "על משטח", a: "--muted-foreground", b: "--surface", min: 4.5 }] },
  { role: "צבע ראשי", token: "--primary", checks: [{ label: "טקסט כפתור עליו", a: "--primary-foreground", b: "--primary", min: 4.5 }] },
  { role: "הדגשה", token: "--accent", checks: [{ label: "טקסט עליה", a: "--accent-foreground", b: "--accent", min: 4.5 }] },
  { role: "רקע VIP", token: "--vip-bg", checks: [{ label: "אקצנט VIP עליו", a: "--vip-accent", b: "--vip-bg", min: 4.5 }] },
  { role: "אקצנט VIP (רק להצטרפות)", token: "--vip-accent", checks: [{ label: "טקסט הכפתור", a: "--vip-accent-fg", b: "--vip-accent", min: 4.5 }] },
  { role: "אזהרה", token: "--danger", checks: [{ label: "על כרטיס", a: "--danger", b: "--card", min: 4.5 }] },
  { role: "הצלחה / מענה בעברית", token: "--success", checks: [{ label: "על כרטיס", a: "--success", b: "--card", min: 4.5 }] },
];

/* ==========================================================================
   Scoped CSS. Unlayered on purpose; dl-* classes never set `display` on
   elements that Tailwind show/hide utilities toggle.
   ========================================================================== */

const LAB_CSS = `
.dl-canvas{container-type:inline-size;container-name:dl;background:var(--background);color:var(--foreground);font-family:var(--f-body);font-size:16px;line-height:1.6;letter-spacing:normal}
.dl-canvas *{font-style:normal}
.dl-canvas h1,.dl-canvas h2,.dl-canvas h3,.dl-canvas p{margin:0}
.dl-canvas ul{list-style:none;margin:0;padding:0}
.dl-canvas :where(a){color:inherit;text-decoration:none}
.dl-canvas :focus-visible{outline:3px solid var(--primary);outline-offset:2px}
.dl-hero :focus-visible,.dl-vip :focus-visible,.dl-footer :focus-visible{outline-color:#fff}
.dl-vip :focus-visible{outline-color:var(--vip-accent)}

.dl-display{font-family:var(--f-display);font-weight:var(--w-display);line-height:var(--lh-display);letter-spacing:var(--ls-display);color:var(--heading)}
.dl-h3{font-family:var(--f-h3);font-weight:700;line-height:1.3;color:var(--heading)}
.dl-muted{color:var(--muted-foreground)}
.dl-meta{font-size:14px;line-height:1.5}
.dl-ok{color:var(--success);font-weight:600}
.dl-surface{background:var(--surface)}

.dl-header{background:var(--header-bg);border-bottom:var(--header-border)}
.dl-iconbtn{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;background:var(--ib-bg);border:var(--ib-border);border-radius:var(--ib-radius);color:var(--heading);cursor:pointer}
.dl-iconbtn:hover{background:var(--surface-subtle)}
.dl-navlink{position:relative;display:inline-flex;align-items:center;min-height:44px;padding:0 12px;font-weight:600;color:var(--foreground);border-radius:var(--r-ctl)}
.dl-navlink[aria-current="page"]{color:var(--nav-active);background:var(--nav-active-bg)}
.dl-navlink:hover{color:var(--primary)}
.dl-blaze{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:var(--blaze-w);height:var(--blaze-h);background:var(--blaze-bg);border-radius:var(--blaze-r);display:none}
.dl-navlink[aria-current="page"] .dl-blaze{display:block}
.dl-join{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;font-weight:700;background:var(--join-bg);color:var(--join-fg);border-radius:var(--join-radius)}

.dl-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 20px;border:1px solid transparent;border-radius:var(--r-ctl);font:inherit;font-weight:700;font-size:16px;line-height:1.2;cursor:pointer;transition:background-color .15s,box-shadow .15s,transform .1s}
.dl-btn-primary{background:var(--primary);color:var(--primary-foreground);border-color:var(--primary);box-shadow:var(--press-btn,none)}
.dl-btn-primary:hover{background:var(--primary-hover)}
.dl-btn-secondary{background:var(--card);color:var(--heading);border-color:var(--card-edge);box-shadow:var(--shadow-card)}
.dl-btn-secondary:hover{background:var(--surface-subtle)}
.dl-btn-ghost{background:transparent;color:var(--primary);border-color:transparent}
.dl-btn-ghost:hover{background:var(--surface-subtle)}
.dl-btn-vip{background:var(--vip-accent);color:var(--vip-accent-fg);border-color:var(--vip-accent);font-size:17px;min-height:52px}
.dl-btn-vip:hover{filter:brightness(1.06)}
.dl-btn-onimage{background:rgba(255,255,255,.14);color:#fff;border-color:#fff}
.dl-btn-onimage:hover{background:rgba(255,255,255,.26)}
.dl-btn-vipline{background:transparent;color:var(--vip-text);border-color:var(--vip-border)}
.dl-btn-vipline:hover{background:rgba(255,255,255,.08)}
.dl-btn-vipghost{background:transparent;color:var(--vip-muted);border-color:transparent;text-decoration:underline;text-underline-offset:4px}
.dl-btn-vipghost:hover{color:var(--vip-text)}
[data-theme="2"] .dl-btn-primary{--press-btn:0 2px 0 var(--primary-hover)}
[data-theme="2"] .dl-btn-vip{box-shadow:0 2px 0 rgba(0,0,0,.4)}
[data-theme="2"] .dl-btn:active,[data-theme="2"] .dl-clickable:active{transform:translateY(2px);box-shadow:none}

.dl-input{width:100%;min-height:48px;background:var(--card);border:1px solid var(--card-edge);border-radius:var(--r-ctl);padding:0 14px;color:var(--foreground);font:inherit}
.dl-input::placeholder{color:var(--muted-foreground)}
.dl-input:focus{border-color:var(--primary);outline:2px solid var(--primary);outline-offset:0}
.dl-input-bare{flex:1;min-width:0;min-height:44px;background:transparent;border:0;padding:0 10px;color:var(--foreground);font:inherit}
.dl-input-bare::placeholder{color:var(--muted-foreground)}
.dl-input-bare:focus{outline:none}
.dl-searchbar{display:flex;align-items:center;gap:6px;padding:6px;background:var(--card);border:1px solid var(--card-edge);border-radius:var(--r-ctl)}
.dl-searchbar:focus-within{outline:3px solid #fff;outline-offset:2px}

.dl-card{background:var(--card);border:1px solid var(--card-edge);border-radius:var(--r-card)}
.dl-clickable{box-shadow:var(--shadow-card);transition:box-shadow .15s,transform .1s}
.dl-clickable:hover{box-shadow:var(--shadow-hover)}
.dl-chip{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;background:var(--card);border:1px solid var(--card-edge);border-radius:var(--r-ctl);color:var(--foreground);font:inherit;font-size:14px;font-weight:600;cursor:pointer}
.dl-chip:hover{background:var(--surface-subtle)}
.dl-chip[aria-pressed="true"]{background:var(--primary);border-color:var(--primary);color:var(--primary-foreground)}
.dl-tag{display:inline-block;padding:1px 8px;background:var(--surface-subtle);color:var(--heading);border-radius:var(--r-tile);font-size:13px;font-weight:600;line-height:1.6}
.dl-tile{flex:none;width:var(--tile,72px);height:var(--tile,72px);background:#fff;border:1px solid var(--card-edge);border-radius:var(--r-tile);overflow:hidden}
.dl-tile img{display:block;width:100%;height:100%}
.dl-tile-logo img{padding:6px;object-fit:contain}
.dl-tile-photo img{object-fit:cover}

.dl-strip{background:var(--accent-soft);color:var(--strip-ink);border-top:1px solid var(--strip-border);padding:8px 14px;font-weight:600;font-size:15px}
.dl-stub{background:var(--accent-soft);border-inline-start:2px dashed var(--card-edge)}
.dl-numeral{font-family:var(--f-display);font-weight:var(--w-display);color:var(--numeral);line-height:1}
.dl-dchip{display:inline-flex;align-items:center;padding:2px 12px;background:var(--discount-soft);color:var(--discount-ink);border-radius:var(--r-ctl);font-family:var(--f-display);font-weight:700;font-size:18px;line-height:1.5}

.dl-signlist{background:var(--card);border:1px solid var(--card-edge);border-radius:var(--r-card);overflow:hidden}
.dl-signlist>li{position:relative}
.dl-signlist>li+li{border-top:1px solid var(--hairline)}

.dl-signrow:hover{background:var(--surface-subtle)}
.dl-flag{position:absolute;top:0;inset-inline-end:0;background:var(--accent);color:var(--accent-foreground);padding:2px 10px;font-size:12px;font-weight:700;line-height:1.6;border-end-start-radius:6px}
@container dl (min-width:48rem){
  .dl-signlist{background:transparent;border:0;overflow:visible;display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .dl-signlist>li{background:var(--card);border:1px solid var(--card-edge);border-radius:var(--r-card);box-shadow:0 2px 0 var(--card-edge);overflow:hidden}
  .dl-signlist>li+li{border-top:1px solid var(--card-edge)}
  .dl-signlist>li:active{transform:translateY(2px);box-shadow:none}
}

.dl-vip{background:var(--vip-bg);color:var(--vip-text);border-radius:var(--r-vip)}
.dl-vipcard{position:relative;overflow:hidden;background:var(--vip-bg);color:var(--vip-text);border:1px solid var(--vip-border);border-radius:var(--r-vip);box-shadow:0 22px 34px -22px rgba(0,0,0,.55)}
.dl-plate{background:var(--plate);border-radius:var(--r-tile);padding:6px 10px;display:inline-flex}
.dl-footer{background:var(--vip-bg);color:var(--vip-muted)}

.dl-danger{background:color-mix(in srgb,var(--danger) 7%,var(--card));border:1px solid var(--danger);border-inline-start-width:5px;border-radius:var(--r-card)}
`;

/* ==========================================================================
   Small shared pieces
   ========================================================================== */

const noNav = (e: MouseEvent) => e.preventDefault();

function Num({ children }: { children: ReactNode }) {
  return (
    <bdi dir="ltr" className="tabular-nums">
      {children}
    </bdi>
  );
}

function Latin({ children }: { children: ReactNode }) {
  return <bdi dir="ltr">{children}</bdi>;
}

function Section({
  children,
  className = "",
  surface = false,
}: {
  children: ReactNode;
  className?: string;
  surface?: boolean;
}) {
  return (
    <section className={`${surface ? "dl-surface" : ""} px-4 py-10 @3xl:px-8 @3xl:py-14 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

/* ==========================================================================
   Slice 1 — Header + Hero
   ========================================================================== */

function SiteHeaderMock() {
  const links = ["ראשי", "מדינות", "מוצ׳יקארד", "קהילות"];
  return (
    <header className="dl-header flex h-16 items-center gap-3 px-4 @3xl:h-[72px] @3xl:px-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/muchiler-logo.webp"
        alt="מוצ׳ילר"
        width={254}
        height={126}
        className="h-10 w-auto object-contain @3xl:h-11"
      />
      <nav aria-label="ניווט ראשי" className="ms-6 hidden flex-1 items-center gap-1 @3xl:flex">
        {links.map((l, i) => (
          <a key={l} href="#" onClick={noNav} className="dl-navlink" aria-current={i === 0 ? "page" : undefined}>
            {l}
            <span className="dl-blaze" aria-hidden />
          </a>
        ))}
      </nav>
      <span className="flex-1 @3xl:hidden" />
      <button type="button" className="dl-iconbtn" aria-label="חיפוש">
        <Search size={20} aria-hidden />
      </button>
      <span className="hidden @3xl:block">
        <a href="#" onClick={noNav} className="dl-join">
          הצטרפות למוצ׳יקארד
        </a>
      </span>
      <span className="@3xl:hidden">
        <button type="button" className="dl-iconbtn" aria-label="תפריט">
          <Menu size={20} aria-hidden />
        </button>
      </span>
    </header>
  );
}

function HeroMock() {
  return (
    <section className="dl-hero relative isolate overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-andes.webp"
        alt="הרי האנדים"
        width={1600}
        height={1067}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in srgb, var(--vip-bg) 50%, transparent) 0%, color-mix(in srgb, var(--vip-bg) 88%, transparent) 100%)",
        }}
      />
      <div className="mx-auto max-w-6xl px-4 py-14 @3xl:px-8 @3xl:py-24">
        <div className="max-w-2xl">
          <h1
            className="dl-display text-[2.25rem] @3xl:text-[3.5rem]"
            style={{ color: "#fff", textShadow: "0 2px 14px rgba(0,0,0,.35)" }}
          >
            המדריך המלא לדרום ומרכז אמריקה
          </h1>
          <p className="mt-4 text-[1.0625rem] @3xl:text-xl" style={{ color: "#fff" }}>
            מדריכים מעודכנים בעברית, מועדון הנחות לתרמילאים וקהילה שכבר עברה את הדרך.
          </p>
          <form className="dl-searchbar mt-7" role="search" onSubmit={(e) => e.preventDefault()}>
            <Search size={20} aria-hidden className="ms-2 flex-none dl-muted" />
            <input
              type="search"
              className="dl-input-bare"
              placeholder="לאן טסים? פרו, קולומביה, ברזיל…"
              aria-label="חיפוש יעד"
            />
            <button type="submit" className="dl-btn dl-btn-primary" aria-label="חיפוש">
              <span className="hidden @md:inline">חיפוש</span>
              <Search size={18} aria-hidden className="@md:hidden" />
            </button>
          </form>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#" onClick={noNav} className="dl-btn dl-btn-primary">
              גלו את המדריכים
            </a>
            <a href="#" onClick={noNav} className="dl-btn dl-btn-onimage">
              מה זה מוצ׳יקארד?
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   Slice 2 — Countries + Peru facts + Safety
   ========================================================================== */

const COUNTRIES = [
  { name: "פרו", img: "/images/country-peru.webp", desc: "מאצ׳ו פיצ׳ו, קוסקו והעמק הקדוש", full: true },
  { name: "קולומביה", img: "/images/country-colombia.webp", desc: "קרטחנה, מדיין ואזור הקפה", full: false },
  { name: "ברזיל", img: "/images/country-brazil.webp", desc: "ריו, מפלי איגואסו והאמזונס", full: false },
];

function CountriesSlice() {
  return (
    <Section surface>
      <h2 className="dl-display text-[1.75rem] @3xl:text-4xl">יעדים נבחרים</h2>
      <p className="dl-muted mt-2">בחרו מדינה וקבלו מדריך, טיפים והטבות מוצ׳יקארד במקום אחד.</p>
      <ul className="mt-6 grid gap-3 @3xl:grid-cols-3 @3xl:gap-5">
        {COUNTRIES.map((c) => (
          <li key={c.name}>
            <a href="#" onClick={noNav} className="dl-card dl-clickable flex overflow-hidden @3xl:flex-col">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.img}
                alt=""
                width={1400}
                height={1050}
                loading="lazy"
                className="h-24 w-24 flex-none object-cover @3xl:aspect-[4/3] @3xl:h-auto @3xl:w-full"
              />
              <div className="flex-1 p-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="dl-h3 text-xl">{c.name}</h3>
                  {c.full && <span className="dl-tag">מדריך מלא</span>}
                </div>
                <p className="dl-muted dl-meta mt-1">{c.desc}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <h3 className="dl-h3 mt-10 text-xl">פרו במבט מהיר</h3>
      <dl className="dl-card mt-3 grid overflow-hidden @3xl:grid-cols-3">
        {[
          { k: "עונה", v: "מאי–אוקטובר" },
          {
            k: "מטבע",
            v: (
              <>
                סול (<Latin>PEN</Latin>)
              </>
            ),
          },
          {
            k: "כרטיס יציאה",
            v: (
              <>
                <Latin>FlyOut</Latin> חינם למוצ׳יקארד
              </>
            ),
          },
        ].map((f, i) => (
          <div
            key={f.k}
            className="px-4 py-3"
            style={i > 0 ? { borderTop: "1px solid var(--hairline)" } : undefined}
          >
            <dt className="dl-muted dl-meta font-semibold">{f.k}</dt>
            <dd className="m-0 font-semibold">{f.v}</dd>
          </div>
        ))}
      </dl>

      <div role="note" className="dl-danger mt-5 flex gap-3 p-4">
        <TriangleAlert size={24} aria-hidden className="mt-0.5 flex-none" style={{ color: "var(--danger)" }} />
        <div>
          <p className="font-bold" style={{ color: "var(--danger)" }}>
            אזהרת בטיחות · קוסקו
          </p>
          <p className="mt-1">
            בלילה מומלץ להזמין מונית דרך המלון או אפליקציה ולא לעצור מונית ברחוב. אל תשאירו טלפון או תיק על השולחן בכיכר הראשית.
          </p>
        </div>
      </div>
    </Section>
  );
}

/* ==========================================================================
   Slice 3 — MuchiCard VIP + Benefits
   ========================================================================== */

type FilterId = "all" | "hostel" | "trek" | "hebrew" | "kosher";

interface Benefit {
  id: string;
  name: ReactNode;
  img: string;
  kind: "logo" | "photo";
  category: "hostel" | "trek" | "transport";
  type: string;
  hebrew: boolean;
  shabbat: boolean;
  discount: number;
  cond: string;
  best?: boolean;
}

const BENEFITS: Benefit[] = [
  {
    id: "point",
    name: "דה פוינט לימה",
    img: "/images/muchicard/peru/point-lima.jpg",
    kind: "logo",
    category: "hostel",
    type: "לינה",
    hebrew: true,
    shabbat: true,
    discount: 10,
    cond: "הנחה על הלינה",
  },
  {
    id: "hop",
    name: <Latin>Peru Hop</Latin>,
    img: "/images/muchicard/peru/peru-hop.jpg",
    kind: "photo",
    category: "transport",
    type: "תחבורה",
    hebrew: true,
    shabbat: false,
    discount: 15,
    cond: "הנחה על כרטיסי האוטובוס",
    best: true,
  },
  {
    id: "alpamayo",
    name: "טראקס אלפמאיו וואראז",
    img: "/images/muchicard/peru/alpamayo-huaraz.jpg",
    kind: "photo",
    category: "trek",
    type: "טרקים",
    hebrew: true,
    shabbat: false,
    discount: 10,
    cond: "הנחה על טרקים מאורגנים",
  },
  {
    id: "hostel-tlv",
    name: "הוסטל תל אביב קוסקו",
    img: "/images/muchicard/peru/hostel-tlv-cusco.jpg",
    kind: "photo",
    category: "hostel",
    type: "לינה",
    hebrew: true,
    shabbat: true,
    discount: 12,
    cond: "הנחה על חדרים ודורמס",
  },
];

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "הכל" },
  { id: "hostel", label: "הוסטלים" },
  { id: "trek", label: "טרקים" },
  { id: "hebrew", label: "✓ מענה בעברית" },
  { id: "kosher", label: "כשר / שבת" },
];

function matchesFilter(b: Benefit, f: FilterId) {
  if (f === "all") return true;
  if (f === "hostel") return b.category === "hostel";
  if (f === "trek") return b.category === "trek";
  if (f === "hebrew") return b.hebrew;
  return b.shabbat;
}

function Tile({ b, size }: { b: Benefit; size: number }) {
  return (
    <span
      className={`dl-tile ${b.kind === "logo" ? "dl-tile-logo" : "dl-tile-photo"}`}
      style={{ "--tile": `${size}px` } as CSSProperties}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={b.img} alt="" width={size} height={size} loading="lazy" />
    </span>
  );
}

function Meta({ b }: { b: Benefit }) {
  return (
    <p className="dl-meta dl-muted flex flex-wrap items-center gap-x-2">
      <span>{b.type}</span>
      {b.hebrew && (
        <>
          <span aria-hidden>·</span>
          <span className="dl-ok inline-flex items-center gap-1">
            <Check size={14} aria-hidden /> עברית
          </span>
        </>
      )}
      {b.shabbat && (
        <>
          <span aria-hidden>·</span>
          <span className="dl-ok inline-flex items-center gap-1">
            <Check size={14} aria-hidden /> שבת
          </span>
        </>
      )}
    </p>
  );
}

function BenefitCard({ b, theme }: { b: Benefit; theme: ThemeId }) {
  const chevron = <ChevronLeft size={20} aria-hidden className="flex-none dl-muted" />;

  if (theme === "1") {
    return (
      <a href="#" onClick={noNav} className="dl-card dl-clickable flex items-stretch overflow-hidden">
        <div className="flex min-w-0 flex-1 gap-3 p-3">
          <Tile b={b} size={72} />
          <div className="min-w-0">
            <h3 className="dl-h3 text-[1.0625rem]">{b.name}</h3>
            <Meta b={b} />
            <p className="dl-meta mt-1">{b.cond}</p>
          </div>
        </div>
        <div className="dl-stub flex w-[92px] flex-none flex-col items-center justify-center gap-0.5 py-3 text-center">
          <span className="dl-numeral text-[1.75rem]">
            <Num>{b.discount}%</Num>
          </span>
          <span className="dl-meta dl-muted font-medium">הנחה</span>
          <ChevronLeft size={18} aria-hidden className="dl-muted" />
        </div>
      </a>
    );
  }

  if (theme === "2") {
    return (
      <>
        <a href="#" onClick={noNav} className="dl-signrow flex items-center gap-3 p-3">
          <Tile b={b} size={64} />
          <div className="min-w-0 flex-1">
            <h3 className="dl-h3 text-[1.0625rem]">{b.name}</h3>
            <Meta b={b} />
            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <Tag size={16} aria-hidden style={{ color: "var(--primary)" }} />
              <span className="dl-numeral text-xl">
                <Num>{b.discount}%</Num>
              </span>
              <span className="dl-meta font-medium">{b.cond}</span>
            </p>
          </div>
          {chevron}
        </a>
        {b.best && <span className="dl-flag">הכי משתלם</span>}
      </>
    );
  }

  if (theme === "3") {
    return (
      <a href="#" onClick={noNav} className="dl-card dl-clickable block p-4">
        <div className="flex items-start gap-3">
          <Tile b={b} size={72} />
          <div className="min-w-0 flex-1">
            <h3 className="dl-h3 text-[1.0625rem]">{b.name}</h3>
            <Meta b={b} />
          </div>
          {chevron}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="dl-dchip">
            <Num>-{b.discount}%</Num>
          </span>
          <span className="dl-meta font-semibold">{b.cond}</span>
        </div>
      </a>
    );
  }

  // current — the "before": full-width yellow ribbon strip
  return (
    <a href="#" onClick={noNav} className="dl-card dl-clickable block overflow-hidden">
      <div className="flex items-center gap-3 p-3">
        <Tile b={b} size={72} />
        <div className="min-w-0 flex-1">
          <h3 className="dl-h3 text-[1.0625rem]">{b.name}</h3>
          <Meta b={b} />
        </div>
        {chevron}
      </div>
      <div className="dl-strip">
        <Num>{b.discount}%</Num> {b.cond}
      </div>
    </a>
  );
}

function VipCardPreview({ theme }: { theme: ThemeId }) {
  return (
    <div className="flex justify-center">
      <div
        className="dl-vipcard flex aspect-[1.586/1] w-full max-w-[380px] flex-col justify-between p-5"
        aria-label="תצוגה מקדימה של כרטיס מוצ׳יקארד דיגיטלי"
        role="img"
      >
        {theme === "1" && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-2 border"
            style={{ borderColor: "var(--vip-accent)", borderRadius: "10px", opacity: 0.85 }}
          />
        )}
        {theme === "2" && (
          <svg
            aria-hidden
            viewBox="0 0 380 240"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.06"
            strokeWidth="1.5"
          >
            {[40, 70, 100, 135, 172, 214].map((rx, i) => (
              <ellipse
                key={rx}
                cx="290"
                cy="60"
                rx={rx}
                ry={[26, 46, 66, 88, 112, 140][i]}
                transform="rotate(-18 290 60)"
              />
            ))}
            {[30, 60, 92].map((r) => (
              <ellipse key={r} cx="70" cy="215" rx={r + 20} ry={r} transform="rotate(12 70 215)" />
            ))}
          </svg>
        )}
        <div className="relative flex items-start justify-between">
          <span className="relative inline-flex">
            {theme === "3" && (
              <span
                aria-hidden
                className="absolute -inset-8"
                style={{ background: "radial-gradient(circle, rgba(140,207,238,.10) 0%, transparent 65%)" }}
              />
            )}
            <span className="dl-plate relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/muchiler-logo.webp"
                alt=""
                width={254}
                height={126}
                className="h-9 w-auto object-contain"
              />
            </span>
          </span>
          <span className="text-sm font-semibold" style={{ color: "var(--vip-muted)" }}>
            מועדון הנחות לתרמילאים
          </span>
        </div>
        <div className="relative">
          <p
            className="text-[2rem]"
            style={{
              fontFamily: "var(--f-display)",
              fontWeight: "var(--w-display)",
              color: "var(--vip-accent)",
              lineHeight: 1.1,
              letterSpacing: "var(--ls-display)",
            }}
          >
            <Latin>MuchiCard</Latin>
          </p>
          <div className="mt-2 flex items-end justify-between text-sm" style={{ color: "var(--vip-muted)" }}>
            <span>
              דנה לוי
              <br />
              <span className="font-semibold" style={{ color: "var(--vip-text)" }}>
                <Num>MC-0000 0000</Num>
              </span>
            </span>
            <span>
              בתוקף עד <Num>12/2026</Num>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BenefitsSlice({ theme }: { theme: ThemeId }) {
  const [filter, setFilter] = useState<FilterId>("all");
  const items = BENEFITS.filter((b) => matchesFilter(b, filter));
  const listClass =
    theme === "2"
      ? "dl-signlist"
      : "grid gap-3 @3xl:grid-cols-2";

  return (
    <Section>
      <div className="grid items-center gap-6 @3xl:grid-cols-2 @3xl:gap-8">
        <div className="dl-vip p-6 @3xl:p-8">
          <p className="text-sm font-semibold" style={{ color: "var(--vip-muted)" }}>
            מועדון מוצ׳יקארד
          </p>
          <h2
            className="dl-display mt-2 text-[1.75rem] @3xl:text-4xl"
            style={{ color: "var(--vip-text)" }}
          >
            הטבות לתרמילאים ישראלים, בכל יעד
          </h2>
          <p className="mt-3" style={{ color: "var(--vip-muted)" }}>
            מציגים את הכרטיס בטלפון ומקבלים הנחה בהוסטלים, בטרקים ובתחבורה.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <a href="#" onClick={noNav} className="dl-btn dl-btn-vip w-full">
              להצטרפות — <bdi className="tabular-nums">149 ₪</bdi> לשנה
            </a>
            <div className="flex flex-wrap gap-x-2 gap-y-1">
              <a href="#" onClick={noNav} className="dl-btn dl-btn-vipline">
                איך מממשים?
              </a>
              <a href="#" onClick={noNav} className="dl-btn dl-btn-vipghost">
                הארכת תוקף
              </a>
            </div>
          </div>
          <p className="dl-meta mt-5" style={{ color: "var(--vip-muted)" }}>
            <Latin>FlyOut</Latin> חינם: כרטיס היציאה מפרו כלול לחברי מוצ׳יקארד.
          </p>
        </div>
        <VipCardPreview theme={theme} />
      </div>

      <div className="mt-12 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="dl-display text-[1.75rem] @3xl:text-4xl">הטבות בפרו</h2>
        <span className="dl-muted dl-meta">נתוני דוגמה לתצוגה בלבד</span>
      </div>

      <div
        role="group"
        aria-label="סינון הטבות"
        className="mt-4 flex flex-wrap gap-2 p-2"
        style={{ background: "var(--surface-subtle)", borderRadius: "var(--r-card)" }}
      >
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className="dl-chip"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="dl-card dl-muted mt-4 p-6 text-center">אין הטבות שמתאימות לסינון הזה.</p>
      ) : (
        <ul className={`mt-4 ${listClass}`}>
          {items.map((b) => (
            <li key={`${theme}-${b.id}`}>
              <BenefitCard b={b} theme={theme} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

/* ==========================================================================
   Slice 4 — Design DNA specimen
   ========================================================================== */

function ContrastBadge({ ratio, min }: { ratio: number; min: number }) {
  const pass = ratio >= min;
  return (
    <span
      className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-bold"
      style={{
        background: pass ? "#e4f4ea" : "#fde8e8",
        color: pass ? "#14532d" : "#8a1c1c",
      }}
    >
      <Num>{ratio.toFixed(2)}:1</Num> {pass ? "✓ עובר" : "✗ לא עובר"} <Num>(≥{min})</Num>
    </span>
  );
}

function SpecimenSlice({ theme }: { theme: Theme }) {
  const [chipOn, setChipOn] = useState(true);
  const v = theme.vars;

  return (
    <Section surface>
      <h2 className="dl-display text-[1.75rem] @3xl:text-4xl">מתחת למכסה המנוע</h2>
      <p className="dl-muted mt-2">
        כיוון {theme.name} · גופנים: <Latin>{theme.fonts}</Latin>
      </p>

      <h3 className="dl-h3 mt-8 text-xl">צבעים ותפקידים</h3>
      <ul className="mt-3 grid gap-3 @3xl:grid-cols-2">
        {SWATCHES.map((s) => (
          <li key={s.token} className="dl-card flex gap-3 p-3">
            <span
              aria-hidden
              className="h-14 w-14 flex-none rounded-md"
              style={{ background: v[s.token], border: "1px solid rgba(0,0,0,.25)" }}
            />
            <div className="min-w-0">
              <p className="font-bold">{s.role}</p>
              <p className="dl-meta dl-muted">
                <Num>{v[s.token]}</Num> · <Latin>{s.token}</Latin>
              </p>
              <div className="mt-1 flex flex-col items-start gap-1">
                {s.checks.map((c) => (
                  <span key={c.label} className="dl-meta flex flex-wrap items-center gap-2">
                    <span>{c.label}:</span>
                    <ContrastBadge ratio={contrast(v[c.a], v[c.b])} min={c.min} />
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="dl-h3 mt-10 text-xl">טיפוגרפיה חיה</h3>
      <div className="dl-card mt-3 divide-y p-4" style={{ borderColor: "var(--card-edge)" }}>
        {[
          { l: "כותרת ראשית H1", n: "36 / 56", c: <span className="dl-display text-4xl @3xl:text-[3.5rem]">המדריך המלא לדרום אמריקה</span> },
          { l: "כותרת משנה H2", n: "28 / 36", c: <span className="dl-display text-[1.75rem] @3xl:text-4xl">הטבות בפרו</span> },
          { l: "כותרת כרטיס H3", n: "17", c: <span className="dl-h3 text-[1.0625rem]">דה פוינט לימה</span> },
          { l: "טקסט קריאה 16px", n: "16", c: <span>מציגים את הכרטיס בטלפון ומקבלים הנחה בהוסטלים, בטרקים ובתחבורה.</span> },
          { l: "מטא־דאטה 14px", n: "14", c: <span className="dl-meta dl-muted font-medium">לינה · ✓ עברית · עודכן לאחרונה</span> },
        ].map((r) => (
          <div key={r.l} className="py-3 first:pt-0 last:pb-0" style={{ borderColor: "var(--hairline)" }}>
            <p className="dl-meta dl-muted mb-1 font-semibold">
              {r.l} · <Num>{r.n}px</Num>
            </p>
            {r.c}
          </div>
        ))}
      </div>

      <h3 className="dl-h3 mt-10 text-xl">מצבים חיים</h3>
      <p className="dl-muted dl-meta mt-1">עברו עם העכבר, לחצו ועברו עם Tab כדי לראות ריחוף, לחיצה ופוקוס.</p>
      <div className="dl-card mt-3 grid gap-5 p-4 @3xl:grid-cols-2">
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="dl-btn dl-btn-primary">ראשי</button>
          <button type="button" className="dl-btn dl-btn-secondary">משני</button>
          <button type="button" className="dl-btn dl-btn-ghost">רפאים</button>
          <span className="dl-vip inline-flex p-2" style={{ borderRadius: "var(--r-ctl)" }}>
            <button type="button" className="dl-btn dl-btn-vip">
              <Num>149 ₪</Num> VIP
            </button>
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <label className="font-semibold" htmlFor="dl-live-input">
            שדה חי
          </label>
          <input id="dl-live-input" className="dl-input" placeholder="הקלידו שם הוסטל או עיר" />
          <div>
            <button
              type="button"
              className="dl-chip"
              aria-pressed={chipOn}
              onClick={() => setChipOn((x) => !x)}
            >
              ✓ מענה בעברית
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-4 @3xl:grid-cols-2">
        <div className="dl-card p-5">
          <h3 className="dl-h3 text-xl" style={{ color: "var(--success)" }}>
            למה הכיוון הזה עובד
          </h3>
          <ul className="mt-3 flex flex-col gap-2">
            {theme.why.map((t) => (
              <li key={t} className="flex gap-2">
                <Check size={18} aria-hidden className="mt-1 flex-none" style={{ color: "var(--success)" }} />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="dl-card p-5">
          <h3 className="dl-h3 text-xl" style={{ color: "var(--danger)" }}>
            מתי הוא פחות מתאים
          </h3>
          <ul className="mt-3 flex flex-col gap-2">
            {theme.when.map((t) => (
              <li key={t} className="flex gap-2">
                <TriangleAlert size={18} aria-hidden className="mt-1 flex-none" style={{ color: "var(--danger)" }} />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function FooterMock() {
  return (
    <footer className="dl-footer px-4 py-8 @3xl:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4">
        <span className="dl-plate" style={{ padding: "8px", borderRadius: "var(--r-tile)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/muchiler-logo.webp" alt="מוצ׳ילר" width={254} height={126} className="h-10 w-auto object-contain" />
        </span>
        <p className="dl-meta">תצוגת עיצוב בלבד · הלוגו תמיד על משטח בהיר בתוך אזורים כהים.</p>
      </div>
    </footer>
  );
}

/* ==========================================================================
   URL sync (isolated useSearchParams)
   ========================================================================== */

function ThemeParamsSync({ onTheme }: { onTheme: (t: ThemeId) => void }) {
  const params = useSearchParams();
  const raw = params.get("theme");
  useEffect(() => {
    onTheme(parseTheme(raw));
  }, [raw, onTheme]);
  return null;
}

/* ==========================================================================
   Studio shell
   ========================================================================== */

export function DesignLabClient({ initialTheme }: { initialTheme?: string }) {
  const [themeId, setThemeId] = useState<ThemeId>(parseTheme(initialTheme));
  const [isMobilePreview, setIsMobilePreview] = useState(false);
  const theme = THEMES[themeId];

  const syncTheme = useCallback((t: ThemeId) => setThemeId(t), []);

  const pick = (t: ThemeId) => {
    setThemeId(t);
    const url = new URL(window.location.href);
    url.searchParams.set("theme", t);
    window.history.replaceState(null, "", url.toString());
  };

  const pill = (active: boolean) =>
    `inline-flex min-h-10 items-center rounded-full border px-3.5 text-sm font-semibold transition-colors ${
      active
        ? "border-white bg-white text-[#111315]"
        : "border-zinc-500 text-zinc-100 hover:bg-zinc-800"
    }`;

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-[#d6d4cf] font-sans" data-design-lab>
      <style>{LAB_CSS}</style>
      <Suspense fallback={null}>
        <ThemeParamsSync onTheme={syncTheme} />
      </Suspense>

      <div className="sticky top-0 z-30 border-b border-zinc-700 bg-[#111315] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-2 text-sm font-semibold text-zinc-100 hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <ArrowRight size={16} aria-hidden />
            חזרה לאתר
          </Link>
          <span className="text-sm font-bold text-zinc-300">מעבדת העיצוב · גל 3</span>
          <div className="order-last flex w-full flex-wrap gap-1.5 md:order-none md:w-auto md:flex-1" role="group" aria-label="בחירת כיוון עיצוב">
            {THEME_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={themeId === id}
                onClick={() => pick(id)}
                className={pill(themeId === id)}
              >
                {id === "current" ? (
                  THEMES[id].name
                ) : (
                  <span>
                    <Num>{id}</Num> · {THEMES[id].name}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="ms-auto hidden gap-1.5 sm:flex" role="group" aria-label="תצוגה">
            <button
              type="button"
              aria-pressed={!isMobilePreview}
              onClick={() => setIsMobilePreview(false)}
              className={`${pill(!isMobilePreview)} gap-1.5`}
            >
              <Monitor size={16} aria-hidden /> דסקטופ
            </button>
            <button
              type="button"
              aria-pressed={isMobilePreview}
              onClick={() => setIsMobilePreview(true)}
              className={`${pill(isMobilePreview)} gap-1.5`}
            >
              <Smartphone size={16} aria-hidden /> מובייל (<Num>390px</Num>)
            </button>
          </div>
        </div>
      </div>

      <div className={isMobilePreview ? "px-2 py-6" : ""}>
        <div
          className={
            isMobilePreview
              ? "mx-auto w-[390px] max-w-full overflow-hidden rounded-[28px] border-[6px] border-[#111315] shadow-2xl"
              : ""
          }
        >
          <div
            dir="rtl"
            lang="he"
            className="dl-canvas"
            data-theme={theme.id}
            data-mobile-preview={isMobilePreview}
            style={theme.vars as CSSProperties}
          >
            <SiteHeaderMock />
            <HeroMock />
            <CountriesSlice />
            <BenefitsSlice theme={theme.id} />
            <SpecimenSlice theme={theme} />
            <FooterMock />
          </div>
        </div>
      </div>
    </div>
  );
}
