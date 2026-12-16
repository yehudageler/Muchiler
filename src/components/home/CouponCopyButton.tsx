"use client";

import * as React from "react";
import * as m from "motion/react-m";
import { Bdi, CopyFeedbackIcon } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

interface CouponCopyButtonProps {
  code: string;
  className?: string;
}

/** Copies text via Clipboard API with a hidden textarea execCommand fallback. */
async function copyTextWithFallback(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.pointerEvents = "none";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function CouponCopyButton({
  code,
  className = "",
}: CouponCopyButtonProps) {
  const [copied, setCopied] = React.useState(false);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const ok = await copyTextWithFallback(code);
    if (!ok) {
      setCopied(false);
      return;
    }
    setCopied(true);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <m.button
      type="button"
      onClick={handleCopy}
      whileTap={{ scale: 0.96 }}
      aria-live="polite"
      aria-label={copied ? `הקוד ${code} הועתק` : `העתק קוד קופון ${code}`}
      data-copied={copied ? "true" : "false"}
      title="העתק קוד קופון"
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 min-h-10 sm:min-h-8 text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        copied
          ? "border-nature/30 bg-nature-soft text-nature-soft-foreground"
          : "border-dashed border-border bg-background text-foreground hover:border-primary/45 hover:bg-primary-soft/50 hover:text-primary-soft-foreground",
        className
      )}
    >
      <span className="inline-flex items-center gap-1.5">
        <CopyFeedbackIcon
          copied={copied}
          copyClassName="text-muted-foreground"
          checkClassName="text-nature-soft-foreground"
        />
        <span className="inline-grid">
          <span
            aria-hidden={copied}
            className={cn(
              "col-start-1 row-start-1",
              copied && "invisible"
            )}
          >
            <Bdi className="font-sans font-bold tracking-wide tabular-nums">
              {code}
            </Bdi>
          </span>
          <span
            aria-hidden={!copied}
            className={cn(
              "col-start-1 row-start-1 text-center font-bold",
              !copied && "invisible"
            )}
          >
            הועתק
          </span>
        </span>
      </span>
    </m.button>
  );
}
