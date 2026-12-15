"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70dvh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-xl bg-danger-soft text-danger">
          <AlertTriangle className="h-8 w-8" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h1 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl text-balance">
            משהו השתבש בטעינת העמוד
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            אירעה תקלה זמנית. אפשר לנסות לטעון מחדש את העמוד או לחזור לדף הבית
            של מוצ׳ילר.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Button
            type="button"
            size="lg"
            onClick={reset}
            className="w-full sm:w-auto font-extrabold"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>נסו שוב</span>
          </Button>
          <Link
            href="/"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "w-full sm:w-auto font-bold",
            })}
          >
            חזרה לדף הבית
          </Link>
        </div>
      </div>
    </div>
  );
}
