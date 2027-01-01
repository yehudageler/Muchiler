"use client";

import * as React from "react";
import { Check, ChevronLeft, ExternalLink, X } from "lucide-react";
import type { PartnerTool } from "@/types/muchiler";
import { closeDialogSmoothly } from "@/lib/dialog-motion";
import { Bdi, renderBidiText } from "@/components/ui/bdi";
import { CouponCopyButton } from "@/components/home/CouponCopyButton";
import { PartnerBrandMark } from "@/components/tools/PartnerBrandMark";

interface PartnerDetailSheetProps {
  tool: PartnerTool;
  onClose: () => void;
}

export function PartnerDetailSheet({ tool, onClose }: PartnerDetailSheetProps) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const titleId = React.useId();

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };
    const handleCancel = (e: Event) => {
      e.preventDefault();
      void closeDialogSmoothly(dialog);
    };
    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("cancel", handleCancel);

    let cleanupFallback: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          void closeDialogSmoothly(dialog);
        }
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("cancel", handleCancel);
      cleanupFallback?.();
    };
  }, [onClose]);

  const primaryOfferHref =
    tool.subOffers?.[0]?.href ?? (tool.href.startsWith("http") ? tool.href : null);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      className="muchiler-sheet mt-auto mb-0 mx-0 w-full max-w-none overflow-hidden rounded-t-2xl rounded-b-none border-t border-card-edge bg-background p-0 text-foreground shadow-[0_-8px_28px_rgba(14,36,54,0.18)] open:flex open:flex-col max-h-[90dvh] sm:m-auto sm:w-[calc(100dvw-2rem)] sm:max-w-lg sm:rounded-xl sm:border sm:shadow-2xl sm:max-h-[88dvh]"
    >
      {/* Top Drag Handle + Close Button */}
      <div className="relative shrink-0 px-4 pt-3 pb-3 min-h-[56px] sm:min-h-[52px] flex items-center justify-center border-b border-border/60">
        <div aria-hidden="true" className="w-10 h-1 rounded-sm bg-border sm:hidden" />
        <button
          type="button"
          onClick={() => {
            if (dialogRef.current) {
              void closeDialogSmoothly(dialogRef.current);
            }
          }}
          aria-label="סגירת פרטי השירות"
          className="absolute end-3 top-2 min-h-11 min-w-11 w-11 h-11 sm:min-h-10 sm:min-w-10 sm:w-10 sm:h-10 rounded-lg bg-surface-chip text-heading flex items-center justify-center hover:bg-border/70 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="min-h-0 flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-4 text-start">
        <div className="flex items-start gap-3.5">
          <PartnerBrandMark toolId={tool.id} iconName={tool.iconName} />
          <div className="min-w-0 flex-1 space-y-1">
            <h2
              id={titleId}
              className="font-heading text-lg sm:text-xl font-bold leading-snug text-heading"
            >
              {tool.cardTitle ?? tool.name}
            </h2>
            {tool.badge && (
              <p className="text-xs font-semibold text-primary">
                {renderBidiText(tool.badge)}
              </p>
            )}
          </div>
        </div>

        <p className="text-sm leading-relaxed text-foreground">
          {renderBidiText(tool.cardSummary ?? tool.tagline)}
        </p>

        {tool.couponCode && (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-accent-soft-border bg-accent-soft px-3.5 py-2.5">
            <span className="text-xs font-bold text-accent-soft-foreground">
              קוד קופון להנחה:
            </span>
            <CouponCopyButton code={tool.couponCode} />
          </div>
        )}

        {tool.details && tool.details.length > 0 && (
          <ul className="space-y-2 rounded-xl border border-card-edge bg-surface p-3.5 text-sm leading-relaxed text-foreground">
            {tool.details.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Check
                  className="h-4 w-4 text-nature shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{renderBidiText(line)}</span>
              </li>
            ))}
          </ul>
        )}

        {tool.subOffers && tool.subOffers.length > 0 && (
          <div className="space-y-2.5">
            <h3 className="font-heading text-sm font-bold text-heading">
              אפשרויות וספקים מומלצים
            </h3>
            <div className="space-y-2">
              {tool.subOffers.map((offer) => (
                <div
                  key={offer.name}
                  className="rounded-xl border border-card-edge bg-card p-3.5 shadow-card space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-heading text-sm font-bold text-heading">
                        <Bdi>{offer.name}</Bdi>
                      </div>
                      <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                        {renderBidiText(offer.perk)}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    {offer.couponCode ? (
                      <CouponCopyButton code={offer.couponCode} />
                    ) : (
                      <span />
                    )}
                    {offer.href && (
                      <a
                        href={offer.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 sm:min-h-8 items-center gap-1 text-xs sm:text-sm font-bold text-primary hover:underline"
                      >
                        <span>מעבר להצעה</span>
                        <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="sr-only"> (נפתח בחלון חדש)</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {primaryOfferHref && (
        <div className="shrink-0 border-t border-border bg-background px-4 sm:px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
          <a
            href={primaryOfferHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-11 rounded-lg bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary-hover active:scale-[0.98] transition-all"
          >
            <span>{tool.ctaLabel ?? "מעבר לשירות"}</span>
            <ExternalLink className="h-4 w-4 rtl:-scale-x-100 shrink-0" aria-hidden="true" />
            <span className="sr-only"> (נפתח בחלון חדש)</span>
          </a>
        </div>
      )}
    </dialog>
  );
}
