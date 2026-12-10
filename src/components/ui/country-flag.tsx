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
    default:
      return (
        <Globe2
          className={cn("h-4 w-4 shrink-0 text-primary", className)}
          {...(label ? { role: "img", "aria-label": `דגל ${label}` } : { "aria-hidden": true })}
        />
      );
  }
}
