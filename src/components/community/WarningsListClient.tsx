"use client";

import * as React from "react";
import { Fragment } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { InfoCard } from "@/components/ui/info-card";

export interface WarningItem {
  id: string;
  location: string;
  title: string;
  details: string;
}

const INITIAL_VISIBLE_COUNT = 4;
const BIDI_LTR_SEGMENT_RE =
  /([A-Za-z][A-Za-z0-9]*(?:\s+[A-Za-z0-9]+)*|\d{1,2}\.\d{1,2}\.\d{2,4})/g;

function renderBidiText(text: string): React.ReactNode {
  const parts = text.split(BIDI_LTR_SEGMENT_RE);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <bdi key={idx} dir="ltr">
        {part}
      </bdi>
    ) : (
      <Fragment key={idx}>{part}</Fragment>
    )
  );
}

/**
 * Progressive-disclosure grid for standard field warnings / dis-recommendations:
 * shows the first 4 advisories immediately and lets users expand the rest cleanly.
 */
export function WarningsListClient({
  warnings,
}: {
  warnings: WarningItem[];
}) {
  const [expanded, setExpanded] = React.useState(false);

  const visibleWarnings = expanded
    ? warnings
    : warnings.slice(0, INITIAL_VISIBLE_COUNT);
  const remainingCount = warnings.length - INITIAL_VISIBLE_COUNT;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visibleWarnings.map((warn) => (
          <InfoCard
            key={warn.id}
            tier="caution"
            eyebrow="שימו לב · דיס-המלצה"
            location={warn.location}
            title={warn.title}
          >
            <p>{renderBidiText(warn.details)}</p>
          </InfoCard>
        ))}
      </div>

      {remainingCount > 0 && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-card-edge bg-card px-4 text-sm font-bold text-primary shadow-card transition hover:border-primary/50 hover:bg-primary-soft"
          >
            <span>
              {expanded
                ? "צמצום הרשימה"
                : `הצגת עוד ${remainingCount} דיווחים מהשטח`}
            </span>
            {expanded ? (
              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
