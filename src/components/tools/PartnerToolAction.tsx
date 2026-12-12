"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { ChevronLeft } from "lucide-react";
import type { PartnerTool } from "@/types/muchiler";
import { cn } from "@/lib/utils";

const PartnerDetailSheet = dynamic(
  () =>
    import("@/components/tools/PartnerDetailSheet").then(
      (mod) => mod.PartnerDetailSheet
    ),
  { ssr: false }
);

interface PartnerToolActionProps {
  tool: PartnerTool;
  label: string;
  variant?: "primary" | "outline";
  className?: string;
}

export function PartnerToolAction({
  tool,
  label,
  variant = "primary",
  className,
}: PartnerToolActionProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          variant === "primary"
            ? "inline-flex w-full sm:w-auto min-h-11 sm:min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover"
            : "inline-flex min-h-11 sm:min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-card-edge bg-card px-4 text-sm font-bold text-primary transition hover:border-primary/45 hover:bg-primary-soft whitespace-nowrap",
          className
        )}
      >
        <span>{label}</span>
        <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
      </button>

      {open && (
        <PartnerDetailSheet tool={tool} onClose={() => setOpen(false)} />
      )}
    </>
  );
}
