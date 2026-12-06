import type * as React from "react";
import {
  Bus,
  Compass,
  CreditCard,
  MessageCircle,
  PlaneTakeoff,
  Radio,
  ShieldCheck,
  Smartphone,
  Stethoscope,
} from "lucide-react";

interface PartnerLogoConfig {
  src: string;
  alt: string;
  width: number;
  height: number;
  heightClass: string;
}

const PARTNER_LOGOS: Record<string, PartnerLogoConfig> = {
  "travel-insurance": {
    src: "/logos/passportcard.png",
    alt: "PassportCard",
    width: 113,
    height: 66,
    heightClass: "h-8",
  },
  "max-card": {
    src: "/logos/max.png",
    alt: "Max",
    width: 820,
    height: 251,
    heightClass: "h-[20px]",
  },
  esim: {
    src: "/logos/airalo.png",
    alt: "Airalo",
    width: 95,
    height: 28,
    heightClass: "h-[22px]",
  },
  booking: {
    src: "/logos/booking.png",
    alt: "Booking.com",
    width: 300,
    height: 50,
    heightClass: "h-[20px]",
  },
};

const FALLBACK_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  Bus,
  Compass,
  CreditCard,
  MessageCircle,
  PlaneTakeoff,
  Radio,
  ShieldCheck,
  Smartphone,
  Stethoscope,
};

/**
 * Renders an optically balanced partner brand logo or a clean thin-stroke icon
 * inside a uniform 32px-tall brand slot without heavy square containers.
 */
export function PartnerBrandMark({
  toolId,
  iconName,
  tone = "primary",
  className = "",
}: {
  toolId: string;
  iconName?: string;
  tone?: "primary" | "nature";
  className?: string;
}) {
  const logo = PARTNER_LOGOS[toolId];

  if (logo) {
    return (
      <div className={`flex h-8 items-center ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          loading="lazy"
          decoding="async"
          className={`${logo.heightClass} w-auto max-w-full object-contain`}
        />
      </div>
    );
  }

  const Icon = (iconName ? FALLBACK_ICONS[iconName] : undefined) ?? Compass;

  return (
    <div className={`flex h-8 items-center ${className}`}>
      <Icon
        strokeWidth={1.6}
        className={`h-6 w-6 shrink-0 ${
          tone === "nature" ? "text-nature" : "text-primary/85"
        }`}
        aria-hidden="true"
      />
    </div>
  );
}
