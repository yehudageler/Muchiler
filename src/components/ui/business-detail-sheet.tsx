"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ChevronLeft,
  ExternalLink,
  Globe,
  MapPin,
  MessageSquareText,
  Tag,
  X,
} from "lucide-react";
import type { MuchicardBenefit, WhatsAppLanguage } from "@/types/muchiler";
import { closeDialogSmoothly } from "@/lib/dialog-motion";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import { CopyFeedbackIcon } from "@/components/motion/MotionPrimitives";
import { Bdi, renderBidiText } from "@/components/ui/bdi";

interface BusinessDetailSheetProps {
  benefit: MuchicardBenefit;
  onClose: () => void;
  onJoinMuchiCard?: () => void;
}

const WHATSAPP_LANG_LABEL: Record<WhatsAppLanguage, string> = {
  he: "עברית",
  en: "אנגלית",
  es: "ספרדית",
};

function WhatsAppLogo({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("fill-current shrink-0", className)}>
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.312-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375s.406 0 .578.016c.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.328.328-.141.656.188.328.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.625 1.609.328.156.516.125.703-.094.188-.219.813-.953 1.031-1.281.219-.328.438-.266.734-.156.297.109 1.906.906 2.234 1.063.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
    </svg>
  );
}

function InstagramLogo({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("shrink-0", className)}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/**
 * Responsive Business Detail Sheet (Bottom Sheet on mobile, centered Modal on desktop).
 * Built strictly from conditional optional blocks so 800+ migrated businesses never leave empty gaps.
 * Always mount conditionally by caller so SSR keeps a single canonical <h1>.
 */
export function BusinessDetailSheet({
  benefit,
  onClose,
  onJoinMuchiCard,
}: BusinessDetailSheetProps) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const titleId = React.useId();
  const [copiedField, setCopiedField] = React.useState<"address" | "coupon" | null>(
    null
  );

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

    // Fallback light-dismiss for browsers lacking HTMLDialogElement.prototype.closedBy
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

  const handleCopy = async (value: string, field: "address" | "coupon") => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch {
      // Fall through to execCommand fallback
    }

    if (!ok) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        textarea.style.pointerEvents = "none";
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }

    if (!ok) return;
    setCopiedField(field);
    setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000);
  };

  const hasHebrew =
    benefit.whatsappLang === "he" || benefit.secondaryWhatsappLang === "he";

  const primaryWaUrl = benefit.whatsappPhone
    ? buildWhatsAppUrl(
        benefit.whatsappPhone,
        benefit.whatsappLang === "he" ? benefit.nameHe : benefit.nameEn,
        benefit.discountBadge,
        benefit.discountBadgeEn,
        benefit.whatsappLang
      )
    : null;

  const secondaryLang = benefit.secondaryWhatsappLang ?? "en";
  const secondaryWaUrl = benefit.secondaryWhatsappPhone
    ? buildWhatsAppUrl(
        benefit.secondaryWhatsappPhone,
        secondaryLang === "he" ? benefit.nameHe : benefit.nameEn,
        benefit.discountBadge,
        benefit.discountBadgeEn,
        secondaryLang
      )
    : null;

  const externalSiteUrl = benefit.websiteUrl || benefit.entradaUrl || null;
  const externalSiteLabel = benefit.websiteUrl ? "אתר העסק" : "Entrada";
  const bookingUrl = benefit.bookingUrl || null;
  const stickyFallbackUrl = externalSiteUrl || bookingUrl;

  const trustLinksCount =
    (benefit.reviewsUrl ? 1 : 0) +
    (benefit.instagramUrl ? 1 : 0) +
    (externalSiteUrl ? 1 : 0) +
    (bookingUrl ? 1 : 0);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      className="muchiler-sheet mt-auto mb-0 mx-0 w-full max-w-none overflow-hidden rounded-t-2xl rounded-b-none border-t border-card-edge bg-background p-0 text-foreground shadow-[0_-8px_28px_rgba(14,36,54,0.18)] open:flex open:flex-col max-h-[90dvh] sm:m-auto sm:w-[calc(100dvw-2rem)] sm:max-w-lg sm:rounded-xl sm:border sm:shadow-2xl sm:max-h-[88dvh]"
    >
      {/* Top Drag Handle + Close Button */}
      <div className="relative shrink-0 px-4 pt-3 pb-3 min-h-[56px] sm:min-h-[52px] flex items-center justify-center">
        <div aria-hidden="true" className="w-10 h-1 rounded-sm bg-border sm:hidden" />
        <button
          type="button"
          onClick={() => {
            if (dialogRef.current) {
              void closeDialogSmoothly(dialogRef.current);
            }
          }}
          aria-label="סגירת פרטי העסק"
          className="absolute end-3 top-1.5 sm:top-2 min-h-11 min-w-11 w-11 h-11 sm:min-h-10 sm:min-w-10 sm:w-10 sm:h-10 rounded-lg bg-surface-chip text-heading flex items-center justify-center hover:bg-border/70 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="min-h-0 flex-1 overflow-y-auto px-4 sm:px-5 pb-5 space-y-4">
        {/* Conditional Full-Width HD Cover Photo (future CMS high-res uploads) */}
        {benefit.coverImageUrl && (
          <div className="relative w-full h-[160px] overflow-hidden rounded-xl bg-surface-chip">
            <Image
              src={benefit.coverImageUrl}
              alt={benefit.nameHe}
              fill
              sizes="(max-width: 640px) 100vw, 512px"
              quality={75}
              className="object-cover"
            />
          </div>
        )}

        {/* Header & Optional Copyable Address */}
        <div className="space-y-2.5 text-start">
          <div className="flex items-start gap-3.5">
            {!benefit.coverImageUrl && benefit.imageUrl && (
              <Image
                src={benefit.imageUrl}
                alt={benefit.nameHe}
                width={92}
                height={92}
                sizes="92px"
                quality={75}
                className={cn(
                  "w-[84px] h-[84px] sm:w-[92px] sm:h-[92px] rounded-xl border border-card-edge shrink-0",
                  benefit.isLogoImage
                    ? "object-contain bg-white p-1.5"
                    : "object-cover bg-surface-chip"
                )}
              />
            )}

            <div className="min-w-0 flex-1 space-y-1">
              <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                <span>{benefit.city}</span>
                <span aria-hidden="true">·</span>
                <span>{benefit.categoryLabel}</span>
                {hasHebrew && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-nature font-semibold">✓ עברית</span>
                  </>
                )}
                {benefit.isKosherFriendly && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium">כשר / שבת</span>
                  </>
                )}
              </div>

              <h2
                id={titleId}
                className="font-heading text-lg sm:text-xl font-bold leading-snug text-heading"
              >
                {benefit.nameHe}
              </h2>

              {benefit.nameEn && (
                <p className="text-xs font-medium text-muted-foreground">
                  <Bdi>{benefit.nameEn}</Bdi>
                </p>
              )}
            </div>
          </div>

          {benefit.address && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground min-w-0">
                <MapPin className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <bdi dir="ltr" className="truncate">
                  {benefit.address}
                </bdi>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(benefit.address!, "address")}
                aria-label="העתקת כתובת"
                title="העתקת כתובת"
                className="min-h-11 min-w-11 sm:min-h-10 sm:min-w-10 px-2.5 rounded-lg bg-surface-chip text-muted-foreground hover:text-heading hover:bg-border/60 active:scale-95 transition-all inline-flex items-center justify-center gap-1 shrink-0 text-xs font-medium cursor-pointer"
              >
                <CopyFeedbackIcon copied={copiedField === "address"} />
                <span className={copiedField === "address" ? "text-nature" : undefined}>
                  {copiedField === "address" ? "הועתק" : "העתק"}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Flexible Vertical Discount Box */}
        <div className="w-full rounded-xl bg-accent-soft border border-accent-soft-border p-3.5 space-y-2.5 text-start">
          <div className="flex items-center gap-1.5 text-accent-soft-foreground">
            <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <h3 className="font-heading text-sm font-bold">הטבת מוצ׳יקארד</h3>
          </div>

          {benefit.discountItems && benefit.discountItems.length > 1 ? (
            <ul className="space-y-1.5 text-sm font-bold text-foreground leading-snug">
              {benefit.discountItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-accent-soft-foreground leading-snug">
                    •
                  </span>
                  <span>{renderBidiText(item)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm font-bold text-foreground leading-snug">
              {renderBidiText(benefit.discountBadge)}
            </p>
          )}

          {benefit.couponCode && (
            <button
              type="button"
              onClick={() => handleCopy(benefit.couponCode!, "coupon")}
              aria-label={
                copiedField === "coupon"
                  ? `הקוד ${benefit.couponCode} הועתק`
                  : `העתקת קוד קופון ${benefit.couponCode}`
              }
              className="w-full min-h-11 flex items-center justify-between gap-2 rounded-lg border border-accent-soft-border bg-background/80 px-3 py-2 hover:bg-background active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span className="text-xs font-semibold text-accent-soft-foreground">
                קוד קופון:{" "}
                <bdi dir="ltr" className="font-mono text-sm font-bold text-heading">
                  {benefit.couponCode}
                </bdi>
              </span>
              <span
                className={cn(
                  "inline-flex items-center justify-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold shrink-0",
                  copiedField === "coupon"
                    ? "bg-nature-soft text-nature-soft-foreground"
                    : "bg-accent-soft text-accent-soft-foreground"
                )}
              >
                <CopyFeedbackIcon copied={copiedField === "coupon"} />
                <span>{copiedField === "coupon" ? "הועתק" : "העתק קוד"}</span>
              </span>
            </button>
          )}

          {benefit.exclusionNote && (
            <p className="flex items-start gap-1.5 text-xs font-medium text-accent-soft-foreground">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{benefit.exclusionNote}</span>
            </p>
          )}

          <div className="pt-2 border-t border-accent-soft-border/70 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-accent-soft-foreground">
              יש להציג כרטיס מוצ׳יקארד בהזמנה ישירה מול העסק.
            </span>
            {onJoinMuchiCard ? (
              <button
                type="button"
                onClick={onJoinMuchiCard}
                className="group inline-flex items-center gap-0.5 font-bold text-primary hover:underline cursor-pointer"
              >
                <span>
                  עדיין אין לך? הצטרף ב-<Bdi>149</Bdi>{"\u00A0"}₪
                </span>
                <ChevronLeft
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </button>
            ) : (
              <Link
                href="/muchicard?join=1"
                className="group inline-flex items-center gap-0.5 font-bold text-primary hover:underline"
              >
                <span>
                  עדיין אין לך? הצטרף ב-<Bdi>149</Bdi>{"\u00A0"}₪
                </span>
                <ChevronLeft
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-foreground leading-relaxed text-start">
          {benefit.description}
        </p>

        {/* Flexible Trust / Social Links Row */}
        {trustLinksCount > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {benefit.reviewsUrl && (
              <a
                href={benefit.reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[110px] h-11 sm:h-10 px-3 rounded-lg bg-primary-soft text-primary text-sm font-bold flex items-center justify-center gap-1.5 hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <MessageSquareText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{trustLinksCount >= 3 ? "המלצות" : "המלצות בקהילה"}</span>
              </a>
            )}

            {benefit.instagramUrl && (
              <a
                href={benefit.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[100px] h-11 sm:h-10 px-3 rounded-lg bg-muted text-foreground text-sm font-bold flex items-center justify-center gap-1.5 hover:bg-surface-chip active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <InstagramLogo className="h-4 w-4 text-foreground" />
                <span>אינסטגרם</span>
              </a>
            )}

            {externalSiteUrl && (
              <a
                href={externalSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[100px] h-11 sm:h-10 px-3 rounded-lg bg-muted text-foreground text-sm font-bold flex items-center justify-center gap-1.5 hover:bg-surface-chip active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{externalSiteLabel}</span>
              </a>
            )}

            {bookingUrl && (
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[100px] h-11 sm:h-10 px-3 rounded-lg bg-muted text-foreground text-sm font-bold flex items-center justify-center gap-1.5 hover:bg-surface-chip active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <ExternalLink className="h-4 w-4 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                <span>השוואה ב-<Bdi>Booking</Bdi></span>
              </a>
            )}
          </div>
        )}
      </div>

      {/* Sticky Bottom Action Bar */}
      {(primaryWaUrl || stickyFallbackUrl) && (
        <div className="sticky bottom-0 z-20 shrink-0 w-full bg-background border-t border-border px-4 sm:px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
          {primaryWaUrl && secondaryWaUrl ? (
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={primaryWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-2.5 rounded-lg bg-nature text-nature-foreground text-sm font-bold flex items-center justify-center gap-1.5 hover:bg-nature-hover active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <WhatsAppLogo className="h-4 w-4" />
                <span>וואטסאפ ({WHATSAPP_LANG_LABEL[benefit.whatsappLang]})</span>
              </a>
              <a
                href={secondaryWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-2.5 rounded-lg bg-nature-soft border border-nature/25 text-nature text-sm font-bold flex items-center justify-center gap-1.5 hover:bg-nature-soft-border/40 active:scale-[0.98] transition-all whitespace-nowrap truncate"
              >
                <WhatsAppLogo className="h-4 w-4" />
                <span className="truncate">
                  {benefit.secondaryLabelHe || "וואטסאפ נוסף"}
                </span>
              </a>
            </div>
          ) : primaryWaUrl ? (
            <a
              href={primaryWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 rounded-lg bg-nature text-nature-foreground text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-nature-hover active:scale-[0.98] transition-all"
            >
              <WhatsAppLogo className="h-5 w-5" />
              <span>
                שליחת הודעה בוואטסאפ · {WHATSAPP_LANG_LABEL[benefit.whatsappLang]}
              </span>
            </a>
          ) : (
            stickyFallbackUrl && (
              <a
                href={stickyFallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-lg bg-primary text-primary-foreground text-[15px] font-bold flex items-center justify-center gap-2 hover:bg-primary-hover active:scale-[0.98] transition-all"
              >
                <ExternalLink className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
                <span>להזמנה באתר העסק</span>
              </a>
            )
          )}
        </div>
      )}
    </dialog>
  );
}
