"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { Bdi, EASE_OUT } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

interface CouponCopyButtonProps {
  code: string;
  className?: string;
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
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleCopy}
      whileTap={{ scale: 0.96 }}
      aria-live="polite"
      aria-label={copied ? `הקוד ${code} הועתק` : `העתק קוד קופון ${code}`}
      title="העתק קוד קופון"
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 min-h-10 sm:min-h-8 text-xs sm:text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        copied
          ? "border-nature/30 bg-nature-soft text-nature-soft-foreground"
          : "border-dashed border-border bg-background text-foreground hover:border-primary/45 hover:bg-primary-soft/50 hover:text-primary-soft-foreground",
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.14, ease: EASE_OUT }}
            className="inline-flex items-center gap-1.5"
          >
            <Check
              className="h-3.5 w-3.5 shrink-0 text-nature"
              aria-hidden="true"
            />
            <span>הועתק</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.14, ease: EASE_OUT }}
            className="inline-flex items-center gap-1.5"
          >
            <Copy
              className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <Bdi className="font-sans font-bold tracking-wide tabular-nums">
              {code}
            </Bdi>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
