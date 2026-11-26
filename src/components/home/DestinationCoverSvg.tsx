import type { HeroPalette } from "@/types/muchiler";

/**
 * Static Tailwind v4 class mapping so country heroes work seamlessly
 * even when country rows are loaded dynamically from Supabase.
 */
export const HERO_PALETTE_CLASSES: Record<HeroPalette, string> = {
  andes: "from-[#0f4c81] via-[#155e95] to-[#1e3a5f]",
  amazon: "from-[#0b6e4f] via-[#138a63] to-[#0a4f3c]",
  patagonia: "from-[#1d6fa5] via-[#2980b9] to-[#164e78]",
  caribbean: "from-[#b45309] via-[#d97706] to-[#92400e]",
  pacific: "from-[#0f766e] via-[#0d9488] to-[#115e59]",
  volcano: "from-[#1e40af] via-[#2563eb] to-[#1e3a8a]",
};

interface DestinationCoverSvgProps {
  palette: HeroPalette;
  flag: string;
  badgeText?: string;
  badgeVariant?: "primary" | "outline";
}

export function DestinationCoverSvg({
  palette,
  flag,
  badgeText,
  badgeVariant = "primary",
}: DestinationCoverSvgProps) {
  const gradientClass = HERO_PALETTE_CLASSES[palette];

  return (
    <div
      className={`relative h-24 w-full overflow-hidden rounded-t-2xl bg-linear-to-bl ${gradientClass}`}
    >
      {/* Layered scenic vector landscape silhouettes */}
      <svg
        viewBox="0 0 360 110"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-35"
      >
        {/* Warm sun / moon glow */}
        <circle cx="58" cy="34" r="18" fill="#fde68a" fillOpacity="0.65" />

        {palette === "andes" && (
          <>
            <path
              d="M0 110 L55 52 L110 82 L175 28 L245 78 L300 44 L360 88 L360 110 Z"
              fill="#000000"
              fillOpacity="0.28"
            />
            <path
              d="M0 110 L90 74 L155 46 L220 92 L290 62 L360 95 L360 110 Z"
              fill="#ffffff"
              fillOpacity="0.18"
            />
          </>
        )}

        {palette === "amazon" && (
          <>
            <path
              d="M0 110 Q70 30 135 76 T260 54 T360 80 L360 110 Z"
              fill="#000000"
              fillOpacity="0.25"
            />
            <path
              d="M0 92 Q90 80 180 94 T360 86 L360 110 L0 110 Z"
              fill="#ffffff"
              fillOpacity="0.18"
            />
          </>
        )}

        {palette === "patagonia" && (
          <>
            <path
              d="M0 110 L40 68 L78 88 L128 20 L165 76 L210 34 L255 86 L312 48 L360 90 L360 110 Z"
              fill="#000000"
              fillOpacity="0.3"
            />
            <path
              d="M115 38 L128 20 L141 38 L128 32 Z M198 48 L210 34 L222 48 L210 43 Z"
              fill="#ffffff"
              fillOpacity="0.55"
            />
          </>
        )}

        {palette === "caribbean" && (
          <>
            <path
              d="M0 84 Q120 62 240 86 T360 76 L360 110 L0 110 Z"
              fill="#000000"
              fillOpacity="0.24"
            />
            <path
              d="M0 96 Q90 88 180 96 T360 92 L360 110 L0 110 Z"
              fill="#ffffff"
              fillOpacity="0.22"
            />
          </>
        )}

        {palette === "pacific" && (
          <>
            <path
              d="M0 92 Q75 70 150 90 T300 84 T360 94 L360 110 L0 110 Z"
              fill="#ffffff"
              fillOpacity="0.2"
            />
            <path
              d="M210 110 L255 48 L315 62 L360 44 L360 110 Z"
              fill="#000000"
              fillOpacity="0.26"
            />
          </>
        )}

        {palette === "volcano" && (
          <>
            <path
              d="M0 110 L110 86 L185 26 L220 26 L295 86 L360 98 L360 110 Z"
              fill="#000000"
              fillOpacity="0.3"
            />
            <path
              d="M185 26 Q202 10 225 18"
              stroke="#ffffff"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              opacity="0.55"
            />
          </>
        )}
      </svg>

      {/* Flag & Status Overlay */}
      <div className="relative z-10 flex h-full items-start justify-between p-3.5">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-2xl shadow-sm backdrop-blur"
          aria-hidden="true"
        >
          {flag}
        </span>

        {badgeText && (
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold shadow-xs ${
              badgeVariant === "primary"
                ? "bg-amber-400 text-slate-950"
                : "bg-white/90 text-slate-900 backdrop-blur"
            }`}
          >
            {badgeText}
          </span>
        )}
      </div>
    </div>
  );
}
