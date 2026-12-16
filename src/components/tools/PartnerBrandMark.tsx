import type * as React from "react";
import { Bdi } from "@/components/ui/bdi";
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
 * Renders an optically balanced partner brand logo, typographic/badge mark,
 * or a clean thin-stroke icon inside a uniform 32px-tall brand slot.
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
  if (toolId === "muchibus") {
    return (
      <div className={`flex h-8 items-center ${className}`}>
        <span
          role="img"
          aria-label="MuchiBus"
          dir="ltr"
          className="inline-flex items-center gap-1.5 font-heading text-[19px] font-extrabold leading-none tracking-tight text-heading"
        >
          <Bus
            strokeWidth={2.4}
            className="h-[18px] w-[18px] shrink-0 text-primary"
            aria-hidden="true"
          />
          <span aria-hidden="true">
            Muchi<span className="text-primary">Bus</span>
          </span>
        </span>
      </div>
    );
  }

  if (toolId === "doctor-insurance") {
    return (
      <div className={`flex h-8 items-center ${className}`}>
        <span className="inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-md bg-nature px-2.5 text-[13px] font-bold leading-none text-nature-foreground">
          <Stethoscope
            strokeWidth={2.2}
            className="h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>
            רופא <Bdi>24/7</Bdi>
          </span>
        </span>
      </div>
    );
  }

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
