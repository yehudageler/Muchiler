"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";

interface CouponCopyButtonProps {
  code: string;
  className?: string;
}

export function CouponCopyButton({ code, className = "" }: CouponCopyButtonProps) {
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
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`inline-flex items-center gap-1.5 rounded-xl border border-dashed border-primary/50 bg-primary-soft/70 px-3 py-1.5 text-xs font-extrabold text-primary-soft-foreground hover:bg-primary-soft transition cursor-pointer ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
          <span className="text-emerald-800">הקוד {code} הועתק!</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>העתק קופון: {code}</span>
        </>
      )}
    </button>
  );
}
