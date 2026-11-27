"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface NativeDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Accessible native HTML <dialog> modal following modern-web-guidance:
 * - Uses dialog.showModal() (top-layer, native focus containment, Esc & mobile back-gesture)
 * - Uses closedby="any" with bounding-rect pointer fallback where unsupported (e.g. Safari)
 * - Uses <h2> for the modal heading so the page keeps a single canonical SEO <h1>
 */
export function NativeDialog({
  open,
  onClose,
  title,
  subtitle,
  children,
  className,
}: NativeDialogProps) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const openRef = React.useRef(false);
  const titleId = React.useId();

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    openRef.current = open;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      if (openRef.current) {
        openRef.current = false;
        onClose();
      }
    };
    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers lacking native HTMLDialogElement.prototype.closedBy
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
          dialog.close();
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
      cleanupFallback?.();
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      className={cn(
        "m-auto w-[calc(100dvw-1.5rem)] max-w-lg rounded-xl border border-border bg-card p-0 text-card-foreground shadow-2xl open:flex open:flex-col max-h-[88dvh]",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
        <div className="space-y-0.5 text-start">
          <h2 id={titleId} className="text-lg font-extrabold text-foreground text-balance">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="סגור חלונית"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground hover:text-foreground transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div className="overflow-y-auto p-5">{children}</div>
    </dialog>
  );
}
