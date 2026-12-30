import { Globe2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CountryFlagProps {
  slug: string;
  label?: string;
  className?: string;
}

/**
 * Crisp inline SVG country flags for consistent rendering across iOS, Android, macOS, and Windows.
 */
export function CountryFlag({ slug, label, className }: CountryFlagProps) {
  const normalized = slug.toLowerCase();
  const baseClass = cn(
    "w-[22px] h-[15px] rounded-[2px] shrink-0 ring-1 ring-black/10",
    className
  );
  const a11yProps = label
    ? { role: "img" as const, "aria-label": `דגל ${label}` }
    : { "aria-hidden": true as const };

  switch (normalized) {
    case "peru":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="7" height="15" x="0" y="0" fill="#D91023" />
          <rect width="7" height="15" x="7" y="0" fill="#FFFFFF" />
          <rect width="7" height="15" x="14" y="0" fill="#D91023" />
        </svg>
      );
    case "colombia":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="7.5" x="0" y="0" fill="#FCD116" />
          <rect width="21" height="3.75" x="0" y="7.5" fill="#003893" />
          <rect width="21" height="3.75" x="0" y="11.25" fill="#CE1126" />
        </svg>
      );
    case "brazil":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="15" x="0" y="0" fill="#009B3A" />
          <polygon points="10.5,1.8 19,7.5 10.5,13.2 2,7.5" fill="#FEDF00" />
          <circle cx="10.5" cy="7.5" r="3.3" fill="#002776" />
        </svg>
      );
    case "argentina":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="5" x="0" y="0" fill="#74ACDF" />
          <rect width="21" height="5" x="0" y="5" fill="#FFFFFF" />
          <rect width="21" height="5" x="0" y="10" fill="#74ACDF" />
          <circle cx="10.5" cy="7.5" r="1.5" fill="#F6B40E" />
        </svg>
      );
    case "chile":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="7.5" x="0" y="0" fill="#FFFFFF" />
          <rect width="21" height="7.5" x="0" y="7.5" fill="#D52B1E" />
          <rect width="7.5" height="7.5" x="0" y="0" fill="#0039A6" />
          <circle cx="3.75" cy="3.75" r="1.5" fill="#FFFFFF" />
        </svg>
      );
    case "ecuador":
    case "galapagos":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="7.5" x="0" y="0" fill="#FFD100" />
          <rect width="21" height="3.75" x="0" y="7.5" fill="#0072CE" />
          <rect width="21" height="3.75" x="0" y="11.25" fill="#EF3340" />
          <circle cx="10.5" cy="7.5" r="1.4" fill="#8C6239" />
        </svg>
      );
    case "mexico":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="7" height="15" x="0" y="0" fill="#006847" />
          <rect width="7" height="15" x="7" y="0" fill="#FFFFFF" />
          <rect width="7" height="15" x="14" y="0" fill="#CE1126" />
          <circle cx="10.5" cy="7.5" r="1.4" fill="#8C6239" />
        </svg>
      );
    case "nicaragua":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="5" x="0" y="0" fill="#0067C6" />
          <rect width="21" height="5" x="0" y="5" fill="#FFFFFF" />
          <rect width="21" height="5" x="0" y="10" fill="#0067C6" />
          <polygon points="10.5,6 12,8.8 9,8.8" fill="#0067C6" />
        </svg>
      );
    case "costa-rica":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="15" x="0" y="0" fill="#002B7F" />
          <rect width="21" height="9.75" x="0" y="2.625" fill="#FFFFFF" />
          <rect width="21" height="4.8" x="0" y="5.1" fill="#CE1126" />
        </svg>
      );
    case "guatemala":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="7" height="15" x="0" y="0" fill="#4997D0" />
          <rect width="7" height="15" x="7" y="0" fill="#FFFFFF" />
          <rect width="7" height="15" x="14" y="0" fill="#4997D0" />
          <circle cx="10.5" cy="7.5" r="1.4" fill="#6E8B3D" />
        </svg>
      );
    case "panama":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="10.5" height="7.5" x="0" y="0" fill="#FFFFFF" />
          <rect width="10.5" height="7.5" x="10.5" y="0" fill="#D21034" />
          <rect width="10.5" height="7.5" x="0" y="7.5" fill="#005293" />
          <rect width="10.5" height="7.5" x="10.5" y="7.5" fill="#FFFFFF" />
          <circle cx="5.25" cy="3.75" r="1.35" fill="#005293" />
          <circle cx="15.75" cy="11.25" r="1.35" fill="#D21034" />
        </svg>
      );
    case "bolivia":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="5" x="0" y="0" fill="#D52B1E" />
          <rect width="21" height="5" x="0" y="5" fill="#F9E300" />
          <rect width="21" height="5" x="0" y="10" fill="#007934" />
        </svg>
      );
    case "uruguay":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="15" x="0" y="0" fill="#FFFFFF" />
          <rect width="21" height="1.8" x="0" y="1.8" fill="#0038A8" />
          <rect width="21" height="1.8" x="0" y="5.4" fill="#0038A8" />
          <rect width="21" height="1.8" x="0" y="9" fill="#0038A8" />
          <rect width="21" height="1.8" x="0" y="12.6" fill="#0038A8" />
          <rect width="8.5" height="7.5" x="0" y="0" fill="#FFFFFF" />
          <circle cx="4.25" cy="3.75" r="2" fill="#FCD116" />
        </svg>
      );
    case "paraguay":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="5" x="0" y="0" fill="#D52B1E" />
          <rect width="21" height="5" x="0" y="5" fill="#FFFFFF" />
          <rect width="21" height="5" x="0" y="10" fill="#0038A8" />
          <circle cx="10.5" cy="7.5" r="1.4" fill="none" stroke="#FCD116" strokeWidth="0.9" />
          <circle cx="10.5" cy="7.5" r="0.6" fill="#009B3A" />
        </svg>
      );
    case "venezuela":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="5" x="0" y="0" fill="#FCD116" />
          <rect width="21" height="5" x="0" y="5" fill="#00247D" />
          <rect width="21" height="5" x="0" y="10" fill="#CF142B" />
          <path
            d="M7.2,8.4 A3.5,3.5 0 0 1 13.8,8.4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="0.8"
            strokeDasharray="0.7 0.9"
          />
        </svg>
      );
    case "antarctica":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="15" x="0" y="0" fill="#1B4E9B" />
          <path
            d="M6.4,5.4 L8.4,3.8 L11.8,4.1 L14.4,6.1 L15.2,8.4 L13.4,10.6 L10.2,11.3 L7.6,10.2 L5.9,8.1 Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "suriname":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="15" x="0" y="0" fill="#377E3F" />
          <rect width="21" height="9" x="0" y="3" fill="#FFFFFF" />
          <rect width="21" height="6" x="0" y="4.5" fill="#B40A2D" />
          <polygon
            points="10.5,5.1 11.1,6.9 13,6.9 11.5,8 12,9.8 10.5,8.7 9,9.8 9.5,8 8,6.9 9.9,6.9"
            fill="#ECC81D"
          />
        </svg>
      );
    case "guyana":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="15" x="0" y="0" fill="#009E49" />
          <polygon points="0,0 21,7.5 0,15" fill="#FFFFFF" />
          <polygon points="0,1.1 18.2,7.5 0,13.9" fill="#FCD116" />
          <polygon points="0,0 10.5,7.5 0,15" fill="#000000" />
          <polygon points="0,1.4 8.6,7.5 0,13.6" fill="#CE1126" />
        </svg>
      );
    case "cuba":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="15" x="0" y="0" fill="#002A8F" />
          <rect width="21" height="3" x="0" y="3" fill="#FFFFFF" />
          <rect width="21" height="3" x="0" y="9" fill="#FFFFFF" />
          <polygon points="0,0 10.5,7.5 0,15" fill="#CF142B" />
          <polygon
            points="3.8,5.4 4.3,6.9 5.8,6.9 4.6,7.8 5,9.3 3.8,8.4 2.6,9.3 3,7.8 1.8,6.9 3.3,6.9"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "belize":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="15" x="0" y="0" fill="#003F87" />
          <rect width="21" height="1.6" x="0" y="0" fill="#CE1126" />
          <rect width="21" height="1.6" x="0" y="13.4" fill="#CE1126" />
          <circle cx="10.5" cy="7.5" r="3.4" fill="#FFFFFF" />
          <circle cx="10.5" cy="7.5" r="2.2" fill="none" stroke="#377E3F" strokeWidth="0.9" />
          <circle cx="10.5" cy="7.5" r="1.1" fill="#8C6239" />
        </svg>
      );
    case "honduras":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="5" x="0" y="0" fill="#00BCE4" />
          <rect width="21" height="5" x="0" y="5" fill="#FFFFFF" />
          <rect width="21" height="5" x="0" y="10" fill="#00BCE4" />
          <circle cx="10.5" cy="7.5" r="0.65" fill="#00BCE4" />
          <circle cx="8.2" cy="6.6" r="0.55" fill="#00BCE4" />
          <circle cx="8.2" cy="8.4" r="0.55" fill="#00BCE4" />
          <circle cx="12.8" cy="6.6" r="0.55" fill="#00BCE4" />
          <circle cx="12.8" cy="8.4" r="0.55" fill="#00BCE4" />
        </svg>
      );
    case "el-salvador":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="5" x="0" y="0" fill="#0F47AF" />
          <rect width="21" height="5" x="0" y="5" fill="#FFFFFF" />
          <rect width="21" height="5" x="0" y="10" fill="#0F47AF" />
          <circle cx="10.5" cy="7.5" r="1.4" fill="#FCD116" />
          <circle cx="10.5" cy="7.5" r="0.7" fill="#377E3F" />
        </svg>
      );
    case "dominican-republic":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="15" x="0" y="0" fill="#FFFFFF" />
          <rect width="9" height="6" x="0" y="0" fill="#002D62" />
          <rect width="9" height="6" x="12" y="0" fill="#CE1126" />
          <rect width="9" height="6" x="0" y="9" fill="#CE1126" />
          <rect width="9" height="6" x="12" y="9" fill="#002D62" />
          <circle cx="10.5" cy="7.5" r="1.15" fill="#377E3F" />
        </svg>
      );
    case "jamaica":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="15" x="0" y="0" fill="#009B3A" />
          <polygon points="0,0 10.5,7.5 0,15" fill="#000000" />
          <polygon points="21,0 10.5,7.5 21,15" fill="#000000" />
          <path d="M0,0 L21,15 M21,0 L0,15" stroke="#FED100" strokeWidth="2.8" />
        </svg>
      );
    case "puerto-rico":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="15" x="0" y="0" fill="#ED0000" />
          <rect width="21" height="3" x="0" y="3" fill="#FFFFFF" />
          <rect width="21" height="3" x="0" y="9" fill="#FFFFFF" />
          <polygon points="0,0 10.5,7.5 0,15" fill="#0050F0" />
          <polygon
            points="3.8,5.4 4.3,6.9 5.8,6.9 4.6,7.8 5,9.3 3.8,8.4 2.6,9.3 3,7.8 1.8,6.9 3.3,6.9"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "bahamas":
      return (
        <svg viewBox="0 0 21 15" className={baseClass} {...a11yProps}>
          <rect width="21" height="5" x="0" y="0" fill="#00778B" />
          <rect width="21" height="5" x="0" y="5" fill="#FFC72C" />
          <rect width="21" height="5" x="0" y="10" fill="#00778B" />
          <polygon points="0,0 10.5,7.5 0,15" fill="#000000" />
        </svg>
      );
    default:
      return (
        <Globe2
          className={cn("h-4 w-4 shrink-0 text-primary", className)}
          {...(label ? { role: "img", "aria-label": `דגל ${label}` } : { "aria-hidden": true })}
        />
      );
  }
}
