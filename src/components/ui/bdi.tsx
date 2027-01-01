import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Pure server-compatible Bidi isolation wrapper for numbers, prices, phone numbers,
 * coupon codes, and English tokens embedded in Hebrew RTL sentences.
 */
export function Bdi({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <bdi dir="ltr" className={cn("tabular-nums", className)} {...props}>
      {children}
    </bdi>
  );
}

const BIDI_TOKEN_RE =
  /([A-Za-z][A-Za-z0-9]*(?:[.-][A-Za-z0-9]+)*(?:\s+[A-Za-z0-9]+(?:[.-][A-Za-z0-9]+)*[%$°+]?)*|\d+(?:[.,/:-]\d+)*(?:[A-Za-z]+|%-?\d*%?|[%$°+])?)/g;

/**
 * Splits mixed Hebrew + LTR/numeric prose and wraps Latin/numeric runs in `<Bdi>`.
 */
export function renderBidiText(text: string): React.ReactNode {
  const normalized = text.replace(/(\d)\s+₪/g, "$1\u00A0₪");
  const parts = normalized.split(BIDI_TOKEN_RE);
  if (parts.length === 1) return normalized;
  return parts.map((part, idx) => {
    if (!part) return null;
    return idx % 2 === 1 ? (
      <Bdi key={idx}>{part}</Bdi>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    );
  });
}
